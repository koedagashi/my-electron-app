const { contextBridge, ipcRenderer  } = require('electron/renderer')

contextBridge.exposeInMainWorld('versions', {
  node: () => process.versions.node,
  chrome: () => process.versions.chrome,
  electron: () => process.versions.electron
})

contextBridge.exposeInMainWorld('myAddon', {
  helloWorld: () => ipcRenderer.invoke('hello-world')
})
