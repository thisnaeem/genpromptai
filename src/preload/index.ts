import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'
import { licenseAPI } from './licensePreload'

// Custom APIs for renderer
const api = {
  // Auto-updater APIs
  checkForUpdates: () => ipcRenderer.invoke('check-for-updates'),
  downloadUpdate: () => ipcRenderer.invoke('download-update'),
  quitAndInstall: () => ipcRenderer.invoke('quit-and-install'),
  // Scraper APIs
  scrapeTitles: (data: any) => ipcRenderer.invoke('scrape-titles', data),
  // Style APIs
  getStyleCategories: () => ipcRenderer.invoke('get-style-categories'),
  getStylesByCategory: (category: string) => ipcRenderer.invoke('get-styles-by-category', category),
  applyStyle: (data: any) => ipcRenderer.invoke('apply-style', data),
  // Gemini AI APIs
  generatePrompts: (data: { apiKey: string; prompt: string; count: number }) =>
    ipcRenderer.invoke('generate-prompts', data),
  // Window controls
  windowMinimize: () => ipcRenderer.send('window-minimize'),
  windowMaximize: () => ipcRenderer.send('window-maximize'),
  windowClose: () => ipcRenderer.send('window-close'),
  // App controls
  appRestart: () => ipcRenderer.send('app-restart'),
  // License APIs
  license: licenseAPI
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
