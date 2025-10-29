export interface URLGeneratorOptions {
  searchTerm: string
  category: 'All' | 'Images' | 'Videos'
  aiFilter: 'All' | 'Generative AI Only' | 'Exclude Generative AI'
  subcategories: {
    photos: boolean
    illustrations: boolean
    vectors: boolean
  }
  pageStart: number
  pageEnd: number
}

export interface GeneratedURL {
  page: number
  url: string
  category: string
  aiFilter: string
  searchTerm: string
}

export class URLGeneratorService {
  private baseUrl = 'https://stock.adobe.com'

  generateURLs(options: URLGeneratorOptions): GeneratedURL[] {
    const urls: GeneratedURL[] = []
    const encodedTerm = encodeURIComponent(options.searchTerm)

    for (let page = options.pageStart; page <= options.pageEnd; page++) {
      const url = this.createURL(options, encodedTerm, page)
      if (url) {
        urls.push({
          page,
          url,
          category: options.category,
          aiFilter: options.aiFilter,
          searchTerm: options.searchTerm
        })
      }
    }

    return urls
  }

  private createURL(options: URLGeneratorOptions, searchTerm: string, page: number): string {
    if (options.category === 'Images') {
      return this.createImageURL(options, searchTerm, page)
    } else if (options.category === 'Videos') {
      return this.createVideoURL(options, searchTerm, page)
    } else {
      return this.createAllURL(options, searchTerm, page)
    }
  }

  private createImageURL(options: URLGeneratorOptions, searchTerm: string, page: number): string {
    let url = `${this.baseUrl}/search/images?`
    url += `filters%5Bcontent_type%3Aphoto%5D=${options.subcategories.photos ? 1 : 0}`
    url += `&filters%5Bcontent_type%3Aillustration%5D=${options.subcategories.illustrations ? 1 : 0}`
    url += `&filters%5Bcontent_type%3Azip_vector%5D=${options.subcategories.vectors ? 1 : 0}`
    url += '&filters%5Bcontent_type%3Avideo%5D=0'
    url += '&filters%5Bcontent_type%3Atemplate%5D=0'
    url += '&filters%5Bcontent_type%3A3d%5D=0'
    url += '&filters%5Bcontent_type%3Aaudio%5D=0'
    url += '&filters%5Bcontent_type%3Aimage%5D=1'
    url += '&filters%5Binclude_stock_enterprise%5D=0'

    url += this.getAIFilterParam(options.aiFilter)
    url += `&k=${searchTerm}&order=relevance&limit=100`
    url += `&search_type=filter-select&search_page=${page}&get_facets=1`

    return url
  }

  private createVideoURL(options: URLGeneratorOptions, searchTerm: string, page: number): string {
    let url = `${this.baseUrl}/search/video?`
    url += 'filters%5Bcontent_type%3Aphoto%5D=0'
    url += '&filters%5Bcontent_type%3Aillustration%5D=0'
    url += '&filters%5Bcontent_type%3Azip_vector%5D=0'
    url += '&filters%5Bcontent_type%3Avideo%5D=1'
    url += '&filters%5Bcontent_type%3Atemplate%5D=0'
    url += '&filters%5Bcontent_type%3A3d%5D=0'
    url += '&filters%5Bcontent_type%3Aaudio%5D=0'
    url += '&filters%5Bcontent_type%3Aimage%5D=0'
    url += '&filters%5Binclude_stock_enterprise%5D=0'

    url += this.getAIFilterParam(options.aiFilter)
    url += `&k=${searchTerm}&order=relevance&limit=100`
    url += `&search_type=filter-select&search_page=${page}&get_facets=1`

    return url
  }

  private createAllURL(options: URLGeneratorOptions, searchTerm: string, page: number): string {
    let url = `${this.baseUrl}/search?`
    url += 'filters%5Bcontent_type%3Aphoto%5D=1'
    url += '&filters%5Bcontent_type%3Aillustration%5D=1'
    url += '&filters%5Bcontent_type%3Azip_vector%5D=1'
    url += '&filters%5Bcontent_type%3Avideo%5D=1'
    url += '&filters%5Bcontent_type%3Atemplate%5D=1'
    url += '&filters%5Bcontent_type%3A3d%5D=1'
    url += '&filters%5Bcontent_type%3Aaudio%5D=0'
    url += '&filters%5Bcontent_type%3Aimage%5D=1'
    url += '&filters%5Binclude_stock_enterprise%5D=0'
    url += `&k=${searchTerm}`
    url += '&order=relevance&search_type=asset-type-change'
    url += `&search_page=${page}&get_facets=1`

    if (options.aiFilter !== 'All') {
      url = url.replace('search_type=asset-type-change', 'search_type=filter-select')
      url += this.getAIFilterParam(options.aiFilter)
    }

    return url
  }

  private getAIFilterParam(filter: string): string {
    if (filter === 'All') return '&filters%5Bgentech%5D=all'
    if (filter === 'Generative AI Only') return '&filters%5Bgentech%5D=only'
    if (filter === 'Exclude Generative AI') return '&filters%5Bgentech%5D=exclude'
    return ''
  }
}
