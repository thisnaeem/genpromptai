import { ipcMain } from 'electron'
import { ScraperService } from '../services/ScraperService'
import { URLGeneratorService } from '../services/URLGeneratorService'
import { StyleService } from '../services/StyleService'

const scraperService = new ScraperService()
const urlGenerator = new URLGeneratorService()
const styleService = new StyleService()

export function registerScraperHandlers(): void {
  ipcMain.handle('scrape-titles', async (_event, data) => {
    try {
      const urls: string[] = []

      // If URL is provided directly
      if (data.url) {
        urls.push(data.url)
      }
      // If search term is provided, generate URLs
      else if (data.searchTerm) {
        const generatedUrls = urlGenerator.generateURLs({
          searchTerm: data.searchTerm,
          category: data.category || 'Images',
          aiFilter: data.aiFilter || 'All',
          subcategories: data.subcategories || {
            photos: true,
            illustrations: true,
            vectors: true
          },
          pageStart: data.pageStart || 1,
          pageEnd: data.pageEnd || 1
        })

        urls.push(...generatedUrls.map((u) => u.url))
      }

      if (urls.length === 0) {
        return { success: false, error: 'No URLs to process' }
      }

      // Scrape all URLs
      const allTitles: string[] = []
      for (const url of urls) {
        try {
          const scrapedTitles = await scraperService.extractTitles(url)
          allTitles.push(...scrapedTitles.map((t) => t.title))
        } catch (error) {
          console.error(`Failed to scrape ${url}:`, error)
        }
      }

      // Remove duplicates
      const uniqueTitles = Array.from(new Set(allTitles))

      return {
        success: true,
        titles: uniqueTitles,
        count: uniqueTitles.length
      }
    } catch (error) {
      console.error('Scraping error:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      }
    }
  })

  ipcMain.handle('get-style-categories', async () => {
    try {
      return {
        success: true,
        categories: styleService.getCategories()
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      }
    }
  })

  ipcMain.handle('get-styles-by-category', async (_event, category: string) => {
    try {
      return {
        success: true,
        styles: styleService.getStylesByCategory(category)
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      }
    }
  })

  ipcMain.handle('apply-style', async (_event, data) => {
    try {
      const { titles, styleName, options } = data
      const styledTitles = styleService.applyStyleToTitles(titles, styleName, options)
      return {
        success: true,
        styledTitles
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      }
    }
  })
}
