const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Java compilation and execution
  compileJava: (code) => ipcRenderer.invoke('compile-java', code),
  runJava: (code, input) => ipcRenderer.invoke('run-java', code, input),
  
  // File operations
  saveFile: (filePath, content) => ipcRenderer.invoke('save-file', filePath, content),
  loadFile: (filePath) => ipcRenderer.invoke('load-file', filePath),
  
  // AI functionality
  ai: {
    reviewCode: (code, options = {}) => ipcRenderer.invoke('ai-review-code', code, options),
    generateTests: (code, options = {}) => ipcRenderer.invoke('ai-generate-tests', code, options),
    getSuggestions: (code, options = {}) => ipcRenderer.invoke('ai-get-suggestions', code, options),
    explainCode: (code, options = {}) => ipcRenderer.invoke('ai-explain-code', code, options),
    getStatus: () => ipcRenderer.invoke('ai-get-status'),
    healthCheck: () => ipcRenderer.invoke('ai-health-check')
  },
  
  // Platform info
  platform: process.platform,
  
  // App info
  getVersion: () => ipcRenderer.invoke('get-version'),
  
  // Window controls (for custom titlebar if needed)
  minimizeWindow: () => ipcRenderer.invoke('minimize-window'),
  maximizeWindow: () => ipcRenderer.invoke('maximize-window'),
  closeWindow: () => ipcRenderer.invoke('close-window')
});