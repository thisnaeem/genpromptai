import axios, { AxiosInstance } from 'axios'
import * as cheerio from 'cheerio'

export interface ScraperConfig {
  maxRetries: number
  timeout: number
  concurrentWorkers: number
}

export interface ScrapedTitle {
  title: string
  url: string
  timestamp: Date
}

export class ScraperService {
  private client: AxiosInstance
  private config: ScraperConfig

  constructor(config: Partial<ScraperConfig> = {}) {
    this.config = {
      maxRetries: 3,
      timeout: 20000,
      concurrentWorkers: 25,
      ...config
    }

    this.client = axios.create({
      timeout: this.config.timeout,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept-Language': 'en-US,en;q=0.9'
      }
    })
  }

  async extractTitles(url: string): Promise<ScrapedTitle[]> {
    let lastError: Error | null = null

    for (let attempt = 0; attempt < this.config.maxRetries; attempt++) {
      try {
        const response = await this.client.get(url)
        const $ = cheerio.load(response.data)
        const titles = new Set<string>()

        // Multiple extraction methods
        $('meta[itemprop="name"]').each((_, el) => {
          const content = $(el).attr('content')
          if (content) titles.add(content.trim())
        })

        $('img[alt]').each((_, el) => {
          const alt = $(el).attr('alt')
          if (alt) titles.add(alt.trim())
        })

        $('a.image-item[title]').each((_, el) => {
          const title = $(el).attr('title')
          if (title) titles.add(title.trim())
        })

        $('[data-test="title-text"]').each((_, el) => {
          const text = $(el).text().trim()
          if (text) titles.add(text)
        })

        return Array.from(titles).map((title) => ({
          title,
          url,
          timestamp: new Date()
        }))
      } catch (error) {
        lastError = error as Error
        if (attempt < this.config.maxRetries - 1) {
          await this.delay(1000 * (attempt + 1))
        }
      }
    }

    throw lastError || new Error('Failed to extract titles')
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }
}
