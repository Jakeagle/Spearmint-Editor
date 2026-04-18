const {dialog} = require("electron"); 
const fs = require('fs/promises'); 
const path = require('path'); 




async function openFileDialog(parentWindow) {
  const result = await dialog.showOpenDialog(parentWindow, {
    properties: ["openFile"]
  });

  if (result.canceled || result.filePaths.length === 0) {
    return {
      canceled: true,
      path: null
    };
  }

  return {
    canceled: false,
    path: result.filePaths[0]
  };
}

async function openFolderDialog(parentWindow) {
  const result = await dialog.showOpenDialog(parentWindow, {
    properties: ["openDirectory"]
  });

  if (result.canceled || result.filePaths.length === 0) {
    return {
      canceled: true,
      path: null
    };
  }

  return {
    canceled: false,
    path: result.filePaths[0]
  };
}

async function readFileContent(filePath){
  const content = await fs.readFile(filePath, "utf-8"); 

  return{
    path: filePath,
    content
  }
}

async function saveFileContent(filePath, content) {
  await fs.writeFile(filePath, content, "utf-8");
}

async function readDirectoryContents(directoryPath) {
  try {
  const entries = await fs.readdir(directoryPath, { withFileTypes: true });
  const sortedEntries = entries.sort((leftEntry, rightEntry) => {
    if (leftEntry.isDirectory() && !rightEntry.isDirectory()) {
      return -1;
    }

    if (!leftEntry.isDirectory() && rightEntry.isDirectory()) {
      return 1;
    }

    return leftEntry.name.localeCompare(rightEntry.name);
  });

  const children = await Promise.all(
    sortedEntries.map(async (entry) => {
      const fullPath = path.join(directoryPath, entry.name);

      if (entry.isDirectory()) {
        return await readDirectoryContents(fullPath);
      }

      return {
        name: entry.name,
        path: fullPath,
        type: "file"
      };
    })
  );

  return {
    name: path.basename(directoryPath),
    path: directoryPath,
    type: "directory",
    children
  };
  } catch (error) {
    console.error(`Error reading directory ${directoryPath}:`, error);
    return {
      name: path.basename(directoryPath),
      path: directoryPath,
      type: "directory",
      children: []
    };
  }
}



module.exports = { 
 openFileDialog, 
 openFolderDialog,
 readFileContent,
 readDirectoryContents,
 saveFileContent
}
