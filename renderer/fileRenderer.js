const explorerPanel = document.getElementById("file-explorer");
const windowTitle = document.getElementById("window-title");
const editorPath = document.getElementById("editor-path");
const editorInput = document.getElementById("editor-input");
const editorLineNumbers = document.getElementById("editor-line-numbers");
const explorerCurrentName = document.getElementById("explorer-current-name");
const explorerBackButton = document.getElementById("explorer-back-button");

let selectedPath = null;
let projectRootPath = null;

function setProjectRoot(path) {
  projectRootPath = path;
}

function updateEditorLineNumbers() {
  const lineCount = Math.max(1, editorInput.value.split("\n").length);
  editorLineNumbers.textContent = Array.from({ length: lineCount }, (_, index) => index + 1).join("\n");
  editorLineNumbers.scrollTop = editorInput.scrollTop;
}

function getPathName(fullPath) {
  return fullPath.split(/[/\\]/).filter(Boolean).pop() || fullPath;
}

function getParentPath(fullPath) {
  if (!fullPath) {
    return null;
  }

  const hasBackslashes = fullPath.includes("\\");
  const normalizedPath = fullPath.replace(/\\/g, "/");

  if (normalizedPath === "/" || /^[A-Za-z]:\/?$/.test(normalizedPath)) {
    return null;
  }

  const trimmedPath = normalizedPath.endsWith("/") ? normalizedPath.slice(0, -1) : normalizedPath;
  const lastSlashIndex = trimmedPath.lastIndexOf("/");

  if (lastSlashIndex < 0) {
    return null;
  }

  if (lastSlashIndex === 0) {
    return "/";
  }

  let parentPath = trimmedPath.slice(0, lastSlashIndex);
  if (/^[A-Za-z]:$/.test(parentPath)) {
    parentPath = `${parentPath}/`;
  }

  return hasBackslashes ? parentPath.replace(/\//g, "\\") : parentPath;
}

function updateLabels(path) {
  const displayName = getPathName(path);

  selectedPath = path;
  windowTitle.textContent = displayName;
  windowTitle.title = path;
  editorPath.textContent = displayName;
  editorPath.title = path;
  explorerCurrentName.textContent = displayName;
  explorerCurrentName.title = path;
  // Disable the back button if we are at the designated root or the system root
  explorerBackButton.disabled = !getParentPath(path) || path === projectRootPath;
}

function setActiveExplorerEntry(path) {
  explorerPanel.querySelectorAll(".explorer-entry.is-active").forEach((entryButton) => {
    entryButton.classList.remove("is-active");
  });

  if (!path) {
    return;
  }

  const activeEntry = explorerPanel.querySelector(`.explorer-entry[data-entry-path="${CSS.escape(path)}"]`);
  if (activeEntry) {
    activeEntry.classList.add("is-active");
  }
}

function renderSelection(type, path, canceled) {
  if (canceled || !path) {
    return;
  }

  updateLabels(path);

  if (type === "file" && !explorerPanel.querySelector(".explorer-tree")) {
    explorerPanel.innerHTML = `
      <div class="text-start">
        <div class="section-label mb-2">Selected File</div>
        <div class="fw-semibold mb-1">${getPathName(path)}</div>
        <div class="muted-label">${path}</div>
      </div>
    `;
  }

  setActiveExplorerEntry(path);
}

function renderFileContent(fileData) {
  if (!fileData || typeof fileData.content !== "string") {
    return;
  }

  editorInput.value = fileData.content;
  updateEditorLineNumbers();
  updateLabels(fileData.path);
  setActiveExplorerEntry(fileData.path);
}

function renderDirectoryNode(node, expanded = false) {
  const collapseId = `directory-${node.path.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
  const childMarkup = (node.children || []).map((childNode) => renderDirectoryNode(childNode)).join("");

  if (node.type === "file") {
    return `
      <li class="mb-1">
        <button
          type="button"
          class="explorer-entry explorer-file btn btn-sm w-100 text-start border-0 px-2 py-1 text-white"
          data-entry-type="file"
          data-entry-path="${node.path}"
          title="${node.path}"
        >
          <svg class="explorer-entry-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M4 2.75h5l3 3v7.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5a1 1 0 0 1 1-1Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>
            <path d="M9 2.75v3h3" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>
          </svg>
          <span class="explorer-entry-name">${node.name}</span>
        </button>
      </li>
    `;
  }

  return `
    <li class="mb-1">
      <button
        type="button"
        class="explorer-entry explorer-directory btn btn-sm w-100 text-start border-0 px-2 py-1 text-white"
        data-entry-type="directory"
        data-entry-path="${node.path}"
        data-bs-toggle="collapse"
        data-bs-target="#${collapseId}"
        aria-expanded="${expanded}"
        aria-controls="${collapseId}"
        title="${node.path}"
      >
        <svg class="explorer-entry-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M2.75 4.25h3.1l1.2 1.5h6.2v6a1 1 0 0 1-1 1h-8.5a1 1 0 0 1-1-1v-6.5a1 1 0 0 1 1-1Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>
        </svg>
        <span class="explorer-entry-name">${node.name}</span>
      </button>
      <ul id="${collapseId}" class="explorer-children collapse${expanded ? " show" : ""} list-unstyled mt-1">
        ${childMarkup}
      </ul>
    </li>
  `;
}

function renderDirectoryContents(directoryTree) {
  if (!directoryTree || directoryTree.type !== "directory") {
    return;
  }

  updateLabels(directoryTree.path);
  explorerPanel.innerHTML = `
    <ul class="explorer-tree list-unstyled mb-0">
      ${renderDirectoryNode(directoryTree, true)}
    </ul>
  `;
  setActiveExplorerEntry(directoryTree.path);
}

explorerPanel.addEventListener("click", async (event) => {
  const entryButton = event.target.closest(".explorer-entry");

  if (!entryButton) {
    return;
  }

  const entryPath = entryButton.dataset.entryPath;
  const entryType = entryButton.dataset.entryType;

  if (!entryPath) {
    return;
  }

  if (entryType === "directory") {
    updateLabels(entryPath);
    setActiveExplorerEntry(entryPath);
    return;
  }

  if (!window.electronAPI || typeof window.electronAPI.loadFileContent !== "function") {
    return;
  }

  renderSelection("file", entryPath, false);
  const fileData = await window.electronAPI.loadFileContent(entryPath);
  renderFileContent(fileData);
});

explorerBackButton.addEventListener("click", async () => {
  const parentPath = getParentPath(selectedPath);


  if (!parentPath || !window.electronAPI || typeof window.electronAPI.loadDirectoryContent !== "function") {
    return;
  }

  // If parentPath exists and is different from current, proceed with navigation
  if (parentPath && parentPath !== selectedPath) {
  const directoryTree = await window.electronAPI.loadDirectoryContent(parentPath);
  renderDirectoryContents(directoryTree);
  }
});

editorInput.addEventListener("input", () => {
  updateEditorLineNumbers();
});

editorInput.addEventListener("scroll", () => {
  editorLineNumbers.scrollTop = editorInput.scrollTop;
});

updateEditorLineNumbers();

window.fileRenderer = {
  renderSelection,
  renderFileContent,
  renderDirectoryContents,
  setProjectRoot,
  getSelectedPath: () => selectedPath
};
