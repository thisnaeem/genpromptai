import { useState } from 'react'
import CustomSelect from './CustomSelect'
import CustomCheckbox from './CustomCheckbox'

interface SearchPanelProps {
  onSearch: (data: SearchData) => void
  isProcessing: boolean
  progress: number
}

interface SearchData {
  searchTerm?: string
  url?: string
  category: string
  aiFilter: string
  subcategories: {
    photos: boolean
    illustrations: boolean
    vectors: boolean
  }
  pageStart: number
  pageEnd: number
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '16px',
    height: '100%',
    overflowY: 'auto' as const,
    padding: '24px'
  },
  heading: {
    marginBottom: '16px',
    fontSize: '12px',
    fontWeight: 600,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
    color: '#94a3b8'
  },
  label: {
    fontSize: '12px',
    fontWeight: 500,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
    color: '#94a3b8',
    marginBottom: '8px',
    display: 'block'
  },
  input: {
    width: '100%',
    padding: '10px 16px',
    borderRadius: '8px',
    border: '1px solid #334155',
    backgroundColor: '#0f172a',
    color: 'white',
    fontSize: '14px'
  },
  button: {
    padding: '10px 16px',
    borderRadius: '8px',
    border: 'none',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  primaryButton: {
    width: '100%',
    padding: '16px 24px',
    marginTop: '8px',
    borderRadius: '8px',
    background: 'linear-gradient(to right, #3b82f6, #2563eb)',
    color: 'white',
    fontWeight: 'bold',
    fontSize: '14px',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
    boxShadow: '0 10px 15px -3px rgba(147, 51, 234, 0.3)'
  },
  select: {
    width: '100%',
    padding: '10px 16px',
    borderRadius: '8px',
    border: '1px solid #334155',
    backgroundColor: '#0f172a',
    color: 'white',
    fontSize: '14px'
  },
  divider: {
    height: '1px',
    backgroundColor: '#1e293b'
  }
}

export default function SearchPanel({ onSearch, isProcessing, progress }: SearchPanelProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [url, setUrl] = useState('')
  const [category, setCategory] = useState('Images')
  const [aiFilter, setAIFilter] = useState('All')
  const [pageMode, setPageMode] = useState<'single' | 'multiple'>('single')
  const [singlePage, setSinglePage] = useState(1)
  const [pageStart, setPageStart] = useState(1)
  const [pageEnd, setPageEnd] = useState(10)
  const [subcategories, setSubcategories] = useState({
    photos: true,
    illustrations: true,
    vectors: true
  })

  const handleSearch = () => {
    if (!searchTerm && !url) return
    onSearch({
      searchTerm: searchTerm || undefined,
      url: url || undefined,
      category,
      aiFilter,
      subcategories,
      pageStart: pageMode === 'single' ? singlePage : pageStart,
      pageEnd: pageMode === 'single' ? singlePage : pageEnd
    })
  }

  return (
    <div style={styles.container}>
      <div>
        <h2 style={styles.heading}>Search & Filters</h2>
      </div>

      {/* URL Input */}
      <div>
        <label style={styles.label}>Direct URL</label>
        <div style={{ display: 'flex', gap: '8px' }}>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://stock.adobe.com/..."
            style={{ ...styles.input, flex: 1 }}
          />
          <button
            onClick={handleSearch}
            disabled={isProcessing || !url}
            style={{
              ...styles.button,
              padding: '10px 24px',
              backgroundColor: '#3b82f6',
              color: 'white',
              opacity: isProcessing || !url ? 0.5 : 1
            }}
          >
            Go
          </button>
        </div>
      </div>

      <div style={styles.divider} />

      {/* Topic Search */}
      <div>
        <label style={styles.label}>Search Topic</label>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="e.g., sunset, technology..."
          style={styles.input}
        />
      </div>

      {/* Category */}
      <div>
        <label style={styles.label}>Category</label>
        <CustomSelect value={category} onChange={setCategory} options={['All', 'Images', 'Videos']} />
      </div>

      {/* AI Filter */}
      <div>
        <label style={styles.label}>Generative AI</label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
          {['All', 'AI Only', 'Exclude AI'].map((filter) => (
            <button
              key={filter}
              onClick={() => setAIFilter(filter)}
              style={{
                ...styles.button,
                backgroundColor: aiFilter === filter ? '#3b82f6' : '#1e293b',
                color: aiFilter === filter ? 'white' : '#94a3b8',
                boxShadow: aiFilter === filter ? '0 10px 15px -3px rgba(59, 130, 246, 0.3)' : 'none'
              }}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Subcategories */}
      {category === 'Images' && (
        <div>
          <label style={styles.label}>Subcategory</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {Object.entries(subcategories).map(([key, value]) => (
              <div
                key={key}
                style={{
                  padding: '10px 16px',
                  borderRadius: '8px',
                  backgroundColor: '#1e293b'
                }}
              >
                <CustomCheckbox
                  checked={value}
                  onChange={(checked) => setSubcategories({ ...subcategories, [key]: checked })}
                  label={key.charAt(0).toUpperCase() + key.slice(1)}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Pages */}
      <div>
        <label style={styles.label}>Pages</label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '8px' }}>
          <button
            onClick={() => setPageMode('single')}
            style={{
              ...styles.button,
              backgroundColor: pageMode === 'single' ? '#3b82f6' : '#1e293b',
              color: pageMode === 'single' ? 'white' : '#94a3b8',
              boxShadow: pageMode === 'single' ? '0 10px 15px -3px rgba(59, 130, 246, 0.3)' : 'none'
            }}
          >
            Single
          </button>
          <button
            onClick={() => setPageMode('multiple')}
            style={{
              ...styles.button,
              backgroundColor: pageMode === 'multiple' ? '#3b82f6' : '#1e293b',
              color: pageMode === 'multiple' ? 'white' : '#94a3b8',
              boxShadow: pageMode === 'multiple' ? '0 10px 15px -3px rgba(59, 130, 246, 0.3)' : 'none'
            }}
          >
            Multiple
          </button>
        </div>
        {pageMode === 'single' ? (
          <input
            type="number"
            value={singlePage}
            onChange={(e) => setSinglePage(Number(e.target.value))}
            min="1"
            style={styles.input}
          />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <input
              type="number"
              value={pageStart}
              onChange={(e) => setPageStart(Number(e.target.value))}
              min="1"
              placeholder="From"
              style={styles.input}
            />
            <input
              type="number"
              value={pageEnd}
              onChange={(e) => setPageEnd(Number(e.target.value))}
              min="1"
              placeholder="To"
              style={styles.input}
            />
          </div>
        )}
      </div>

      {/* Action Button */}
      <button
        onClick={handleSearch}
        disabled={isProcessing || (!searchTerm && !url)}
        style={{
          ...styles.primaryButton,
          opacity: isProcessing || (!searchTerm && !url) ? 0.5 : 1,
          cursor: isProcessing || (!searchTerm && !url) ? 'not-allowed' : 'pointer'
        }}
        onMouseEnter={(e) => {
          if (!isProcessing && (searchTerm || url)) {
            e.currentTarget.style.background = 'linear-gradient(to right, #2563eb, #1d4ed8)'
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'linear-gradient(to right, #3b82f6, #2563eb)'
        }}
      >
        {isProcessing ? 'Processing...' : 'Extract Titles'}
      </button>

      {/* Progress */}
      {isProcessing && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ height: '8px', borderRadius: '9999px', backgroundColor: '#1e293b', overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                background: 'linear-gradient(to right, #3b82f6, #2563eb)',
                width: `${progress}%`,
                transition: 'width 0.3s'
              }}
            />
          </div>
          <p style={{ textAlign: 'center', fontSize: '12px', color: '#94a3b8' }}>{progress}% Complete</p>
        </div>
      )}
    </div>
  )
}
