import { ipcRenderer } from "electron";

export const licenseAPI = {
  initialize: () => ipcRenderer.invoke("license:initialize"),
  isActivated: () => ipcRenderer.invoke("license:isActivated"),
  hasStored: () => ipcRenderer.invoke("license:hasStored"),
  activate: (license: string) =>
    ipcRenderer.invoke("license:activate", license),
  login: (username: string, password: string) =>
    ipcRenderer.invoke("license:login", username, password),
  register: (username: string, password: string, license: string) =>
    ipcRenderer.invoke("license:register", username, password, license),
  getInfo: () => ipcRenderer.invoke("license:getInfo"),
  getDetailedInfo: () => ipcRenderer.invoke("license:getDetailedInfo"),
  verify: () => ipcRenderer.invoke("license:verify"),
  deactivate: () => ipcRenderer.invoke("license:deactivate"),
};
