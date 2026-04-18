const {contextBridge, ipcRenderer} = require("electron"); 



contextBridge.exposeInMainWorld("electronAPI", {
  minimizeWindow: () => ipcRenderer.invoke("window:minimize"), 
  toggleMaximize: () => ipcRenderer.invoke("window:toggle-maximize"),
  closeWindow: () => ipcRenderer.invoke("window:close"),
  openFileWindow: () => ipcRenderer.invoke("dialog:open-file"), 
  openDirectoryWindow: () => ipcRenderer.invoke("dialog:open-directory"),
  loadFileContent: (filePath) => ipcRenderer.invoke("loadFileContent", filePath), 
  loadDirectoryContent: (directoryPath) => ipcRenderer.invoke("loadDirectoryContent", directoryPath),
  saveFileChanges: (filePath, content) => ipcRenderer.invoke("saveFileChanges", filePath, content)
});