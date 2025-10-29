import { useState } from 'react'
import { Search01Icon, File01Icon, Copy01Icon, Delete02Icon } from 'hugeicons-react'
import Toolbar from './Toolbar'
import AdvancedEditor from './AdvancedEditor'
import ConfirmDialog from './ConfirmDialog'
import TextReplacementDialog from './TextReplacementDialog'
import SkeletonLoader from './SkeletonLoader'

interface Title {
  id: string
  original: string
  styled: string
  timestamp: Date
}

interface TitleViewerProps {
  titles: Title[]
  onTitlesUpdate: (titles: Title[]) => void
  isGenerating?: boolean
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column' as const,
    height: '100%'
  },
  controls: {
    borderBottom: '1px solid #1e293b',
    backgroundColor: '#0f172a',
    padding: '16px'
  },
  searchContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  },
  searchInputWrapper: {
    position: 'relative' as const,
    flex: 1
  },
  searchInput: {
    width: '100%',
    padding: '8px 16px 8px 40px',
    borderRadius: '8px',
    border: '1px solid #334155',
    backgroundColor: '#020617',
    color: 'white',
    fontSize: '14px'
  },
  searchIcon: {
    position: 'absolute' as const,
    left: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    width: '20px',
    height: '20px',
    color: '#64748b'
  },
  tabs: {
    display: 'flex',
    borderBottom: '1px solid #1e293b',
    backgroundColor: '#0f172a'
  },
  tab: (isActive: boolean) => ({
    flex: 1,
    padding: '12px 24px',
    fontSize: '14px',
    fontWeight: 500,
    color: isActive ? 'white' : '#94a3b8',
    backgroundColor: 'transparent',
    border: 'none',
    borderBottom: isActive ? '2px solid #3b82f6' : '2px solid transparent',
    cursor: 'pointer',
    transition: 'all 0.2s'
  }),
  content: {
    flex: 1,
    overflowY: 'auto' as const,
    backgroundColor: '#020617',
    padding: '16px'
  },
  emptyState: {
    display: 'flex',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  },
  emptyStateContent: {
    textAlign: 'center' as const
  },
  titleCard: {
    marginBottom: '8px',
    padding: '16px',
    borderRadius: '8px',
    border: '1px solid #1e293b',
    backgroundColor: '#0f172a',
    transition: 'all 0.2s'
  },
  titleCardInner: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px'
  },
  titleIndex: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '32px',
    height: '32px',
    flexShrink: 0,
    borderRadius: '8px',
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    fontSize: '14px',
    fontWeight: 500,
    color: '#3b82f6'
  },
  titleText: {
    flex: 1,
    fontSize: '14px',
    lineHeight: '1.6',
    color: '#e2e8f0'
  },
  actionButtons: {
    display: 'flex',
    gap: '4px',
    opacity: 0,
    transition: 'opacity 0.2s'
  }
}

// Add keyframe animation for spinner
const styleSheet = document.createElement('style')
styleSheet.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`
if (!document.head.querySelector('style[data-spinner]')) {
  styleSheet.setAttribute('data-spinner', 'true')
  document.head.appendChild(styleSheet)
}

export default function TitleViewer({ titles, onTitlesUpdate, isGenerating = false }: TitleViewerProps) {
  const [activeTab, setActiveTab] = useState<'original' | 'styled'>('original')
  const [searchQuery, setSearchQuery] = useState('')
  const [showUnique, setShowUnique] = useState(false)
  const [fontSize, setFontSize] = useState(14)
  const [showAdvancedEditor, setShowAdvancedEditor] = useState(false)
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [showTextReplacement, setShowTextReplacement] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  const filteredTitles = titles.filter((title) => {
    const text = activeTab === 'original' ? title.original : title.styled
    return text.toLowerCase().includes(searchQuery.toLowerCase())
  })

  const displayTitles = showUnique
    ? filteredTitles.filter(
      (title, index, self) =>
        index ===
        self.findIndex((t) =>
          activeTab === 'original' ? t.original === title.original : t.styled === title.styled
        )
    )
    : filteredTitles

  const handleExport = (format: 'txt' | 'csv' | 'xlsx') => {
    if (titles.length === 0) return

    const timestamp = new Date().toISOString().split('T')[0]
    const filename = `titles-export-${timestamp}`

    if (format === 'txt') {
      // Export as plain text - only titles
      const textContent = titles
        .map((title) => title.styled)
        .join('\n')

      const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8;' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${filename}.txt`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } else if (format === 'csv') {
      // Export as CSV - only Title column
      const headers = ['Title']
      const csvRows = [headers.join(',')]

      titles.forEach((title) => {
        const row = [`"${title.styled.replace(/"/g, '""')}"`]
        csvRows.push(row.join(','))
      })

      const csvContent = csvRows.join('\n')
      const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${filename}.csv`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } else if (format === 'xlsx') {
      // Export as Excel - only Title column
      import('xlsx').then((XLSX) => {
        const worksheet = XLSX.utils.json_to_sheet(
          titles.map((title) => ({
            'Title': title.styled
          }))
        )

        const workbook = XLSX.utils.book_new()
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Titles')

        // Set column width
        worksheet['!cols'] = [
          { wch: 80 }
        ]

        XLSX.writeFile(workbook, `${filename}.xlsx`)
      })
    }
  }

  const handleImport = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.csv'
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (!file) return

      const reader = new FileReader()
      reader.onload = (event) => {
        try {
          const csvContent = event.target?.result as string
          const lines = csvContent.split('\n')

          // Skip header row
          const dataLines = lines.slice(1).filter(line => line.trim())

          const newTitles = dataLines.map((line, index) => {
            // Parse CSV line (handle quoted fields)
            const matches = line.match(/(".*?"|[^,]+)(?=\s*,|\s*$)/g) || []
            const fields = matches.map(field => field.replace(/^"|"$/g, '').replace(/""/g, '"'))

            return {
              id: `${Date.now()}-${index}`,
              original: fields[1] || '',
              styled: fields[2] || '',
              timestamp: new Date(fields[3] || Date.now())
            }
          })

          onTitlesUpdate([...titles, ...newTitles])
        } catch (error) {
          console.error('Failed to import titles:', error)
          alert('Failed to import CSV file. Please check the file format.')
        }
      }
      reader.readAsText(file)
    }
    input.click()
  }

  const handleZoomIn = () => {
    setFontSize((prev) => Math.min(prev + 2, 24))
  }

  const handleZoomOut = () => {
    setFontSize((prev) => Math.max(prev - 2, 10))
  }

  const handleClearAll = () => {
    if (titles.length === 0) return
    setShowConfirmDialog(true)
  }

  const handleConfirmClear = () => {
    onTitlesUpdate([])
    setShowConfirmDialog(false)
  }

  // Calculate similarity between two strings using Levenshtein distance
  const calculateSimilarity = (str1: string, str2: string): number => {
    const s1 = str1.toLowerCase().trim()
    const s2 = str2.toLowerCase().trim()

    if (s1 === s2) return 1

    const len1 = s1.length
    const len2 = s2.length

    if (len1 === 0 || len2 === 0) return 0

    // Create distance matrix
    const matrix: number[][] = []
    for (let i = 0; i <= len1; i++) {
      matrix[i] = [i]
    }
    for (let j = 0; j <= len2; j++) {
      matrix[0][j] = j
    }

    // Calculate Levenshtein distance
    for (let i = 1; i <= len1; i++) {
      for (let j = 1; j <= len2; j++) {
        const cost = s1[i - 1] === s2[j - 1] ? 0 : 1
        matrix[i][j] = Math.min(
          matrix[i - 1][j] + 1,      // deletion
          matrix[i][j - 1] + 1,      // insertion
          matrix[i - 1][j - 1] + cost // substitution
        )
      }
    }

    const distance = matrix[len1][len2]
    const maxLen = Math.max(len1, len2)

    // Return similarity score (0 to 1)
    return 1 - distance / maxLen
  }

  const handleRemoveDuplicates = async () => {
    if (titles.length === 0) return

    setIsProcessing(true)

    // Add a small delay to show the animation
    await new Promise(resolve => setTimeout(resolve, 800))

    const similarityThreshold = 0.85 // 85% similarity threshold
    const unique: Title[] = []
    const seen = new Set<number>()

    for (let i = 0; i < titles.length; i++) {
      if (seen.has(i)) continue

      const currentTitle = activeTab === 'original' ? titles[i].original : titles[i].styled
      let isDuplicate = false

      // Check against already added unique titles
      for (let j = 0; j < unique.length; j++) {
        const uniqueTitle = activeTab === 'original' ? unique[j].original : unique[j].styled
        const similarity = calculateSimilarity(currentTitle, uniqueTitle)

        if (similarity >= similarityThreshold) {
          isDuplicate = true
          break
        }
      }

      if (!isDuplicate) {
        unique.push(titles[i])

        // Mark similar titles as seen
        for (let k = i + 1; k < titles.length; k++) {
          if (seen.has(k)) continue

          const compareTitle = activeTab === 'original' ? titles[k].original : titles[k].styled
          const similarity = calculateSimilarity(currentTitle, compareTitle)

          if (similarity >= similarityThreshold) {
            seen.add(k)
          }
        }
      }
    }

    if (unique.length < titles.length) {
      onTitlesUpdate(unique)
      console.log(`Removed ${titles.length - unique.length} similar/duplicate titles`)
    }

    setIsProcessing(false)
  }

  const handleAdvancedEdit = () => {
    setShowAdvancedEditor(true)
  }

  const handleAdvancedEditorApply = (updatedTitles: Title[]) => {
    onTitlesUpdate(updatedTitles)
  }

  const handleTextReplace = () => {
    setShowTextReplacement(true)
  }

  const handleTextReplaceApply = (findText: string, replaceText: string, deleteMode: boolean) => {
    if (titles.length === 0) return

    // Escape special regex characters
    const escapedFindText = findText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

    const updatedTitles = titles.map((title) => {
      const field = activeTab === 'original' ? 'original' : 'styled'
      const text = title[field]
      const newText = deleteMode
        ? text.replace(new RegExp(escapedFindText, 'gi'), '')
        : text.replace(new RegExp(escapedFindText, 'gi'), replaceText)

      return {
        ...title,
        [field]: newText
      }
    })

    onTitlesUpdate(updatedTitles)
  }

  const handleSort = (order: 'asc' | 'desc') => {
    if (titles.length === 0) return

    const sorted = [...titles].sort((a, b) => {
      const textA = activeTab === 'original' ? a.original : a.styled
      const textB = activeTab === 'original' ? b.original : b.styled

      if (order === 'asc') {
        return textA.localeCompare(textB)
      } else {
        return textB.localeCompare(textA)
      }
    })

    onTitlesUpdate(sorted)
  }

  const handleCopyTitle = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const handleDeleteTitle = (titleId: string) => {
    const updatedTitles = titles.filter((title) => title.id !== titleId)
    onTitlesUpdate(updatedTitles)
  }

  return (
    <div style={{ ...styles.container, position: 'relative' }}>
      {/* Toolbar */}
      <Toolbar
        onExport={handleExport}
        onImport={handleImport}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onClearAll={handleClearAll}
        onRemoveDuplicates={handleRemoveDuplicates}
        onAdvancedEdit={handleAdvancedEdit}
        onTextReplace={handleTextReplace}
        onSort={handleSort}
        disabled={titles.length === 0}
      />

      {/* Text Replacement Dialog */}
      {showTextReplacement && (
        <TextReplacementDialog
          onApply={handleTextReplaceApply}
          onClose={() => setShowTextReplacement(false)}
        />
      )}

      {/* Advanced Editor Modal */}
      {showAdvancedEditor && (
        <AdvancedEditor
          titles={titles}
          activeTab={activeTab}
          onClose={() => setShowAdvancedEditor(false)}
          onApply={handleAdvancedEditorApply}
        />
      )}

      {/* Confirm Dialog */}
      {showConfirmDialog && (
        <ConfirmDialog
          title="Clear All Titles"
          message="Are you sure you want to clear all titles? This action cannot be undone."
          onConfirm={handleConfirmClear}
          onCancel={() => setShowConfirmDialog(false)}
        />
      )}

      {/* Controls */}
      <div style={styles.controls}>
        <div style={styles.searchContainer}>
          <div style={styles.searchInputWrapper}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search titles..."
              style={styles.searchInput}
            />
            <Search01Icon style={styles.searchIcon} size={20} />
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={showUnique}
              onChange={(e) => setShowUnique(e.target.checked)}
              style={{ width: '16px', height: '16px' }}
            />
            <span style={{ fontSize: '14px', color: '#94a3b8', whiteSpace: 'nowrap' }}>Unique Only</span>
          </label>

          <div style={{ fontSize: '14px', color: '#94a3b8', whiteSpace: 'nowrap' }}>
            Total: <span style={{ fontWeight: 600, color: 'white' }}>{displayTitles.length}</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={styles.tabs}>
        <button
          onClick={() => setActiveTab('original')}
          style={styles.tab(activeTab === 'original')}
          onMouseEnter={(e) => {
            if (activeTab !== 'original') {
              e.currentTarget.style.color = '#cbd5e1'
            }
          }}
          onMouseLeave={(e) => {
            if (activeTab !== 'original') {
              e.currentTarget.style.color = '#94a3b8'
            }
          }}
        >
          Original Titles
        </button>
        <button
          onClick={() => setActiveTab('styled')}
          style={styles.tab(activeTab === 'styled')}
          onMouseEnter={(e) => {
            if (activeTab !== 'styled') {
              e.currentTarget.style.color = '#cbd5e1'
            }
          }}
          onMouseLeave={(e) => {
            if (activeTab !== 'styled') {
              e.currentTarget.style.color = '#94a3b8'
            }
          }}
        >
          Styled Titles
        </button>
      </div>

      {/* Title List */}
      <div style={styles.content}>
        {isProcessing && (
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(2, 6, 23, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
            backdropFilter: 'blur(4px)'
          }}>
            <div style={{
              textAlign: 'center',
              padding: '32px',
              borderRadius: '12px',
              backgroundColor: '#0f172a',
              border: '1px solid #1e293b'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                margin: '0 auto 16px',
                border: '3px solid #1e293b',
                borderTop: '3px solid #3b82f6',
                borderRadius: '50%',
                animation: 'spin 0.8s linear infinite'
              }} />
              <p style={{ color: '#e2e8f0', fontSize: '16px', fontWeight: 500 }}>
                Removing Duplicates...
              </p>
              <p style={{ color: '#64748b', fontSize: '14px', marginTop: '8px' }}>
                Analyzing {titles.length} titles
              </p>
            </div>
          </div>
        )}
        {displayTitles.length === 0 && !isGenerating ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyStateContent}>
              <File01Icon size={64} color="#334155" style={{ margin: '0 auto' }} />
              <p style={{ marginTop: '16px', color: '#94a3b8' }}>No titles yet</p>
              <p style={{ marginTop: '8px', fontSize: '14px', color: '#475569' }}>
                Start by extracting titles from a URL or search term
              </p>
            </div>
          </div>
        ) : (
          <div>
            {displayTitles.map((title, index) => (
              <div
                key={title.id}
                style={styles.titleCard}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#334155'
                  e.currentTarget.style.backgroundColor = '#1e293b'
                  const buttonContainer = e.currentTarget.querySelector('.action-buttons') as HTMLElement
                  if (buttonContainer) buttonContainer.style.opacity = '1'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#1e293b'
                  e.currentTarget.style.backgroundColor = '#0f172a'
                  const buttonContainer = e.currentTarget.querySelector('.action-buttons') as HTMLElement
                  if (buttonContainer) buttonContainer.style.opacity = '0'
                }}
              >
                <div style={styles.titleCardInner}>
                  <div style={styles.titleIndex}>{index + 1}</div>
                  <div style={{ ...styles.titleText, fontSize: `${fontSize}px` }}>
                    {activeTab === 'original' ? title.original : title.styled}
                  </div>
                  <div className="action-buttons" style={styles.actionButtons}>
                    <button
                      onClick={() => handleCopyTitle(activeTab === 'original' ? title.original : title.styled)}
                      style={{
                        padding: '4px',
                        backgroundColor: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#94a3b8',
                        display: 'flex',
                        alignItems: 'center'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = '#3b82f6'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = '#94a3b8'
                      }}
                      title="Copy title"
                    >
                      <Copy01Icon size={20} />
                    </button>
                    <button
                      onClick={() => handleDeleteTitle(title.id)}
                      style={{
                        padding: '4px',
                        backgroundColor: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#94a3b8',
                        display: 'flex',
                        alignItems: 'center'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = '#ef4444'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = '#94a3b8'
                      }}
                      title="Delete title"
                    >
                      <Delete02Icon size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Show skeleton loader while generating */}
            {isGenerating && <SkeletonLoader count={3} />}
          </div>
        )}
      </div>
    </div>
  )
}
