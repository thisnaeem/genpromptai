import { useState, useEffect } from 'react'
import { Cancel01Icon } from 'hugeicons-react'

interface Title {
  id: string
  original: string
  styled: string
  timestamp: Date
}

interface AdvancedEditorProps {
  titles: Title[]
  activeTab: 'original' | 'styled'
  onClose: () => void
  onApply: (updatedTitles: Title[]) => void
}

interface EditableTitle extends Title {
  selected: boolean
  displayText: string
}

export default function AdvancedEditor({
  titles,
  activeTab,
  onClose,
  onApply
}: AdvancedEditorProps) {
  const [editableTitles, setEditableTitles] = useState<EditableTitle[]>([])
  const [addBefore, setAddBefore] = useState('')
  const [addAfter, setAddAfter] = useState('')
  const [replaceText, setReplaceText] = useState('')
  const [withText, setWithText] = useState('')
  const [caseSensitive, setCaseSensitive] = useState(false)
  const [trimWhitespace, setTrimWhitespace] = useState(true)

  useEffect(() => {
    setEditableTitles(
      titles.map((title) => ({
        ...title,
        selected: false,
        displayText: activeTab === 'original' ? title.original : title.styled
      }))
    )
  }, [titles, activeTab])

  const handleSelectAll = () => {
    setEditableTitles((prev) => prev.map((t) => ({ ...t, selected: true })))
  }

  const handleDeselectAll = () => {
    setEditableTitles((prev) => prev.map((t) => ({ ...t, selected: false })))
  }

  const handleInvertSelection = () => {
    setEditableTitles((prev) => prev.map((t) => ({ ...t, selected: !t.selected })))
  }

  const handleToggleSelection = (id: string) => {
    setEditableTitles((prev) =>
      prev.map((t) => (t.id === id ? { ...t, selected: !t.selected } : t))
    )
  }

  const handleDeleteSelected = () => {
    // Delete selected titles immediately
    setEditableTitles((prev) => prev.filter((t) => !t.selected))
  }

  const applyTextOperations = () => {
    setEditableTitles((prev) =>
      prev.map((title) => {
        if (!title.selected) return title

        let text = title.displayText

        // Add before
        if (addBefore) {
          text = addBefore + text
        }

        // Add after
        if (addAfter) {
          text = text + addAfter
        }

        // Replace
        if (replaceText) {
          if (caseSensitive) {
            text = text.split(replaceText).join(withText)
          } else {
            const regex = new RegExp(replaceText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi')
            text = text.replace(regex, withText)
          }
        }

        // Trim whitespace
        if (trimWhitespace) {
          text = text.trim()
        }

        return { ...title, displayText: text }
      })
    )
  }

  const handleApply = () => {
    const updatedTitles = editableTitles.map((editableTitle) => {
      if (activeTab === 'original') {
        return {
          ...editableTitle,
          original: editableTitle.displayText
        }
      } else {
        return {
          ...editableTitle,
          styled: editableTitle.displayText
        }
      }
    })
    onApply(updatedTitles)
    onClose()
  }

  useEffect(() => {
    applyTextOperations()
  }, [addBefore, addAfter, replaceText, withText, caseSensitive, trimWhitespace])

  const styles = {
    overlay: {
      position: 'fixed' as const,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    },
    modal: {
      width: '90%',
      maxWidth: '1000px',
      height: '80vh',
      backgroundColor: '#0f172a',
      borderRadius: '12px',
      border: '1px solid #334155',
      display: 'flex',
      flexDirection: 'column' as const,
      overflow: 'hidden'
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 24px',
      borderBottom: '1px solid #1e293b',
      backgroundColor: '#020617'
    },
    title: {
      fontSize: '18px',
      fontWeight: 600,
      color: 'white'
    },
    closeButton: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '32px',
      height: '32px',
      borderRadius: '6px',
      backgroundColor: 'transparent',
      border: 'none',
      color: '#94a3b8',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    content: {
      flex: 1,
      padding: '24px',
      overflowY: 'auto' as const
    },
    section: {
      marginBottom: '24px'
    },
    sectionTitle: {
      fontSize: '12px',
      fontWeight: 600,
      textTransform: 'uppercase' as const,
      letterSpacing: '0.05em',
      color: '#94a3b8',
      marginBottom: '12px'
    },
    buttonGroup: {
      display: 'flex',
      gap: '8px',
      marginBottom: '16px'
    },
    button: {
      padding: '8px 16px',
      borderRadius: '6px',
      border: '1px solid #334155',
      backgroundColor: '#1e293b',
      color: '#cbd5e1',
      fontSize: '13px',
      fontWeight: 500,
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    inputGroup: {
      marginBottom: '12px'
    },
    label: {
      display: 'block',
      fontSize: '13px',
      fontWeight: 500,
      color: '#94a3b8',
      marginBottom: '6px'
    },
    input: {
      width: '100%',
      padding: '10px 12px',
      borderRadius: '6px',
      border: '1px solid #334155',
      backgroundColor: '#020617',
      color: 'white',
      fontSize: '14px'
    },
    checkbox: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginBottom: '8px',
      cursor: 'pointer'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse' as const,
      marginTop: '16px'
    },
    tableHeader: {
      backgroundColor: '#1e293b',
      borderBottom: '2px solid #334155'
    },
    th: {
      padding: '12px',
      textAlign: 'left' as const,
      fontSize: '13px',
      fontWeight: 600,
      color: '#cbd5e1',
      textTransform: 'uppercase' as const,
      letterSpacing: '0.05em'
    },
    tr: {
      borderBottom: '1px solid #1e293b',
      transition: 'background-color 0.2s'
    },
    td: {
      padding: '12px',
      fontSize: '14px',
      color: '#e2e8f0'
    },
    footer: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: '12px',
      padding: '16px 24px',
      borderTop: '1px solid #1e293b',
      backgroundColor: '#020617'
    },
    primaryButton: {
      padding: '10px 24px',
      borderRadius: '6px',
      background: 'linear-gradient(to right, #3b82f6, #2563eb)',
      color: 'white',
      fontSize: '14px',
      fontWeight: 600,
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    deleteButton: {
      padding: '8px 16px',
      borderRadius: '6px',
      border: '1px solid #dc2626',
      backgroundColor: '#7f1d1d',
      color: 'white',
      fontSize: '13px',
      fontWeight: 500,
      cursor: 'pointer',
      transition: 'all 0.2s'
    }
  }

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={styles.header}>
          <h2 style={styles.title}>Advanced Text Editor</h2>
          <button
            onClick={onClose}
            style={styles.closeButton}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#1e293b'
              e.currentTarget.style.color = 'white'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent'
              e.currentTarget.style.color = '#94a3b8'
            }}
          >
            <Cancel01Icon size={20} />
          </button>
        </div>

        {/* Content */}
        <div style={styles.content}>
          {/* Selection Controls */}
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Selection</div>
            <div style={styles.buttonGroup}>
              <button
                onClick={handleSelectAll}
                style={styles.button}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#334155'
                  e.currentTarget.style.borderColor = '#3b82f6'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#1e293b'
                  e.currentTarget.style.borderColor = '#334155'
                }}
              >
                Select All
              </button>
              <button
                onClick={handleDeselectAll}
                style={styles.button}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#334155'
                  e.currentTarget.style.borderColor = '#3b82f6'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#1e293b'
                  e.currentTarget.style.borderColor = '#334155'
                }}
              >
                Deselect All
              </button>
              <button
                onClick={handleInvertSelection}
                style={styles.button}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#334155'
                  e.currentTarget.style.borderColor = '#3b82f6'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#1e293b'
                  e.currentTarget.style.borderColor = '#334155'
                }}
              >
                Invert Selection
              </button>
            </div>
          </div>

          {/* Text Operations */}
          <div style={styles.section}>
            <div style={styles.sectionTitle}>Text Operations</div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Add Before:</label>
              <input
                type="text"
                value={addBefore}
                onChange={(e) => setAddBefore(e.target.value)}
                style={styles.input}
                placeholder="Text to add before selected titles"
              />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Add After:</label>
              <input
                type="text"
                value={addAfter}
                onChange={(e) => setAddAfter(e.target.value)}
                style={styles.input}
                placeholder="Text to add after selected titles"
              />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Replace:</label>
              <input
                type="text"
                value={replaceText}
                onChange={(e) => setReplaceText(e.target.value)}
                style={styles.input}
                placeholder="Text to find"
              />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>With:</label>
              <input
                type="text"
                value={withText}
                onChange={(e) => setWithText(e.target.value)}
                style={styles.input}
                placeholder="Replacement text"
              />
            </div>
            <label style={styles.checkbox}>
              <input
                type="checkbox"
                checked={caseSensitive}
                onChange={(e) => setCaseSensitive(e.target.checked)}
              />
              <span style={{ fontSize: '14px', color: '#cbd5e1' }}>Case sensitive</span>
            </label>
            <label style={styles.checkbox}>
              <input
                type="checkbox"
                checked={trimWhitespace}
                onChange={(e) => setTrimWhitespace(e.target.checked)}
              />
              <span style={{ fontSize: '14px', color: '#cbd5e1' }}>Trim whitespace</span>
            </label>
            <button
              onClick={handleDeleteSelected}
              style={styles.deleteButton}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#991b1b'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#7f1d1d'
              }}
            >
              Delete Selected Titles
            </button>
          </div>

          {/* Titles Table */}
          <div style={{ overflowX: 'auto' }}>
            <table style={styles.table}>
              <thead style={styles.tableHeader}>
                <tr>
                  <th style={{ ...styles.th, width: '50px' }}>✓</th>
                  <th style={{ ...styles.th, width: '80px' }}>Index</th>
                  <th style={styles.th}>Title</th>
                </tr>
              </thead>
              <tbody>
                {editableTitles.map((title, index) => (
                  <tr
                    key={title.id}
                    style={{
                      ...styles.tr,
                      backgroundColor: title.selected ? 'rgba(59, 130, 246, 0.1)' : 'transparent'
                    }}
                    onMouseEnter={(e) => {
                      if (!title.selected) {
                        e.currentTarget.style.backgroundColor = '#1e293b'
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!title.selected) {
                        e.currentTarget.style.backgroundColor = 'transparent'
                      }
                    }}
                  >
                    <td style={styles.td}>
                      <input
                        type="checkbox"
                        checked={title.selected}
                        onChange={() => handleToggleSelection(title.id)}
                        style={{ cursor: 'pointer' }}
                      />
                    </td>
                    <td style={styles.td}>{index + 1}</td>
                    <td style={styles.td}>{title.displayText}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div style={styles.footer}>
          <button
            onClick={onClose}
            style={styles.button}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#334155'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#1e293b'
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleApply}
            style={styles.primaryButton}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'linear-gradient(to right, #2563eb, #1d4ed8)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'linear-gradient(to right, #3b82f6, #2563eb)'
            }}
          >
            Apply Changes
          </button>
        </div>
      </div>
    </div>
  )
}
