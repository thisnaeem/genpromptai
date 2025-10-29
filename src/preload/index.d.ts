import { ElectronAPI } from '@electron-toolkit/preload'

declare global {
  interface Window {
    electron: ElectronAPI
    api: {
      checkForUpdates: () => Promise<any>
      downloadUpdate: () => Promise<any>
      quitAndInstall: () => Promise<void>
      scrapeTitles: (data: any) => Promise<{
        success: boolean
        titles?: string[]
        count?: number
        error?: string
      }>
      getStyleCategories: () => Promise<{
        success: boolean
        categories?: string[]
        error?: string
      }>
      getStylesByCategory: (category: string) => Promise<{
        success: boolean
        styles?: string[]
        error?: string
      }>
      applyStyle: (data: {
        titles: string[]
        styleName: string
        options?: {
          midjourney?: boolean
          aspectRatio?: string
        }
      }) => Promise<{
        success: boolean
        styledTitles?: string[]
        error?: string
      }>
      generatePrompts: (data: {
        apiKey: string
        prompt: string
        count: number
        imageBase64?: string
      }) => Promise<{
        success: boolean
        prompts?: string[]
        error?: string
      }>
      windowMinimize: () => void
      windowMaximize: () => void
      windowClose: () => void
      appRestart: () => void
      license: {
        initialize: () => Promise<{ success: boolean; isValid?: boolean; error?: string }>
        isActivated: () => Promise<boolean>
        hasStored: () => Promise<boolean>
        activate: (license: string) => Promise<{ success: boolean; error?: string }>
        login: (username: string, password: string) => Promise<{ success: boolean; error?: string }>
        register: (username: string, password: string, license: string) => Promise<{ success: boolean; error?: string }>
        getInfo: () => Promise<{ success: boolean; data?: any; error?: string }>
        getDetailedInfo: () => Promise<{ success: boolean; data?: any; error?: string }>
        verify: () => Promise<{ success: boolean; isValid?: boolean; error?: string }>
        deactivate: () => Promise<{ success: boolean; error?: string }>
      }
    }
  }
}
