const {app, BrowserWindow, ipcMain} = require('electron'); 
const {openFileDialog, openFolderDialog, readFileContent, readDirectoryContents, saveFileContent} = require('./core/fileSystem/filesystem.js');

const path = require('path'); 

const xDefault = 1200;
const yDefault = 800


let mainWindow; 

function createWindow() {
   
mainWindow= new BrowserWindow({
        width: xDefault, 
        height: yDefault,
        frame: false,
        autoHideMenuBar: true,
        webPreferences:{
        contextIsolation: true,
        nodeIntegration: false, 
        preload: path.join(__dirname, "preload.js")
        }
        
    });


    mainWindow.setMenuBarVisibility(false);
    mainWindow.loadFile(path.join(__dirname, "renderer/index.html")); 
}



app.whenReady().then(() => {
    createWindow(); 
})

//------------------------------------IPC FUNCTIONS------------------------//
//Window Management

ipcMain.handle("window:minimize", () =>{
    if (mainWindow) {
        mainWindow.minimize(); 
    }
})

ipcMain.handle("window:toggle-maximize", () =>{
    if(!mainWindow){
       return
    }
    if(mainWindow.isMaximized()){
      mainWindow.unmaximize(); 
    } else{
        mainWindow.maximize(); 
    }
  
})

ipcMain.handle("window:close", () => {
    if (mainWindow) {
        mainWindow.close(); 
    }
})

ipcMain.handle("dialog:open-file", async ()=> {
     return await openFileDialog(mainWindow)
})

ipcMain.handle("dialog:open-directory", async () =>{
   return await openFolderDialog(mainWindow)
})


ipcMain.handle("loadFileContent", async (event, filePath) =>{
    return await readFileContent(filePath); 
})

ipcMain.handle("loadDirectoryContent", async (event, directoryPath) =>{
    return await readDirectoryContents(directoryPath); 
})


ipcMain.handle("saveFileChanges", async (event, filePath, content) =>{
    return await saveFileContent(filePath, content);
})

//-----------------------------END OF IPC FUNCTIONS-----------------------//