function closeAllMenus() {
  document.querySelectorAll(".menu-dropdown.is-open").forEach((menu) => {
    menu.classList.remove("is-open");
  });

  document.querySelectorAll(".menu-link[aria-expanded='true']").forEach((button) => {
    button.setAttribute("aria-expanded", "false");
  });
}

function toggleMenu(button) {
  const menuId = button.dataset.menuTarget;
  const menu = document.getElementById(menuId);
  const isOpen = menu?.classList.contains("is-open");

  closeAllMenus();

  if (!menu || isOpen) {
    return;
  }

  menu.classList.add("is-open");
  button.setAttribute("aria-expanded", "true");
}

function bindMenuButtons() {
  const menuButtons = document.querySelectorAll(".menu-link[data-menu-target]");

  menuButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleMenu(button);
    });
  });

  document.querySelectorAll(".menu-dropdown").forEach((menu) => {
    menu.addEventListener("click", (event) => {
      event.stopPropagation();
    });
  });

  document.addEventListener("click", () => {
    closeAllMenus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeAllMenus();
    }
  });
}

function bindToolButtons() {
  const toolButtons = document.querySelectorAll(".tool-button[data-tool-name]");

  toolButtons.forEach((button) => {
    button.addEventListener("click", () => {
      toolButtons.forEach((toolButton) => {
        toolButton.classList.remove("is-active");
      });

      button.classList.add("is-active");
      console.log(`[tools] ${button.dataset.toolName} clicked`);
    });
  });
}

async function handleSave() {
  const fileRenderer = getFileRenderer();
  if (!fileRenderer || typeof fileRenderer.getSelectedPath !== "function") {
    return;
  }

  const path = fileRenderer.getSelectedPath();
  const editorInput = document.getElementById("editor-input");

  if (!path || !editorInput) {
    return;
  }

  const electronAPI = window.electronAPI;
  if (electronAPI && typeof electronAPI.saveFileChanges === "function") {
    try {
      await electronAPI.saveFileChanges(path, editorInput.value);
    } catch (err) {
      console.error("[save] Error saving file:", err);
    }
  }
}

function bindMenuOptions() {
  const optionIds = [
    "menu-file-save",
    "menu-edit-undo",
    "menu-edit-redo",
    "menu-edit-find",
    "menu-view-explorer",
    "menu-view-chat",
    "menu-view-command-palette",
    "menu-help-docs",
    "menu-help-shortcuts",
    "menu-help-about"
  ];

  optionIds.forEach((id) => {
    const button = document.getElementById(id);
    if (!button) {
      return;
    }

    button.addEventListener("click", async () => {
      if (id === "menu-file-save") {
        await handleSave();
      }
      console.log(`[menu] ${id} clicked`);
      closeAllMenus();
    });
  });
}

function getFileRenderer() {
  if (
    !window.fileRenderer ||
    typeof window.fileRenderer.renderSelection !== "function" ||
    typeof window.fileRenderer.renderFileContent !== "function" ||
    typeof window.fileRenderer.renderDirectoryContents !== "function" ||
    typeof window.fileRenderer.setProjectRoot !== "function" ||
    typeof window.fileRenderer.getSelectedPath !== "function"
  ) {
    console.warn("[renderer] fileRenderer methods are not available");
    return null;
  }

  return window.fileRenderer;
}

function bindFileDialogActions() {
  const fileOpenButton = document.getElementById("menu-file-open");
  const folderOpenButton = document.getElementById("menu-file-open-folder");

  if (fileOpenButton) {
    fileOpenButton.addEventListener("click", async () => {
      const electronAPI = window.electronAPI;

      if (!electronAPI || typeof electronAPI.openFileWindow !== "function") {
        console.warn("[dialog] openFileWindow is not wired yet");
        return;
      }

      const result = await electronAPI.openFileWindow();
      console.log("[dialog] open file result:", result);
      if (result.canceled) {
        closeAllMenus();
        return;
      }

      const fileRenderer = getFileRenderer();
      if (fileRenderer) {
        fileRenderer.renderSelection("file", result.path, result.canceled);
      }

      if (typeof electronAPI.loadFileContent === "function") {
        const fileData = await electronAPI.loadFileContent(result.path);
        if (fileRenderer) {
          fileRenderer.renderFileContent(fileData);
        }
      } else {
        console.warn("[file] loadFileContent is not wired yet");
      }

      closeAllMenus();
    });
  }

  if (folderOpenButton) {
    folderOpenButton.addEventListener("click", async () => {
      const electronAPI = window.electronAPI;

      if (!electronAPI || typeof electronAPI.openDirectoryWindow !== "function") {
        console.warn("[dialog] openDirectoryWindow is not wired yet");
        return;
      }

      const result = await electronAPI.openDirectoryWindow();
      console.log("[dialog] open folder result:", result);
      if (result.canceled) {
        closeAllMenus();
        return;
      }

      const fileRenderer = getFileRenderer();
      if (fileRenderer) {
        fileRenderer.setProjectRoot(result.path);
        fileRenderer.renderSelection("folder", result.path, result.canceled);
      }

      if (typeof electronAPI.loadDirectoryContent === "function") {
        const directoryTree = await electronAPI.loadDirectoryContent(result.path);
        if (fileRenderer) {
          fileRenderer.renderDirectoryContents(directoryTree);
        }
      } else {
        console.warn("[folder] loadDirectoryContent is not wired yet");
      }

      closeAllMenus();
    });
  }
}

function bindWindowControls() {
  const controls = [
    { id: "window-minimize", method: "minimizeWindow" },
    { id: "window-maximize", method: "toggleMaximize" },
    { id: "window-close", method: "closeWindow" }
  ];

  controls.forEach(({ id, method }) => {
    const button = document.getElementById(id);

    if (!button) {
      return;
    }

    button.addEventListener("click", async () => {
      const electronAPI = window.electronAPI;

      if (!electronAPI || typeof electronAPI[method] !== "function") {
        console.warn(`[window] ${method} is not wired yet`);
        return;
      }

      await electronAPI[method]();
    });
  });
}

function bindGlobalShortcuts() {
  window.addEventListener("keydown", async (event) => {
    const isCtrl = event.ctrlKey || event.metaKey;

    if (isCtrl && event.key.toLowerCase() === "s") {
      event.preventDefault();
      await handleSave();
    }

    if (isCtrl && event.key.toLowerCase() === "o") {
      event.preventDefault();
      document.getElementById("menu-file-open")?.click();
    }

    if (isCtrl && event.key.toLowerCase() === "k") {
      event.preventDefault();
      document.getElementById("menu-file-open-folder")?.click();
    }
  });
}

window.addEventListener("DOMContentLoaded", () => {
  bindMenuButtons();
  bindToolButtons();
  bindMenuOptions();
  bindFileDialogActions();
  bindWindowControls();
  bindGlobalShortcuts();
});
