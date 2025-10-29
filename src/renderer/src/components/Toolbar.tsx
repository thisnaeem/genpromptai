import { useState } from 'react'
import {
  Download01Icon,
  Upload01Icon,
  ZoomIcon,
  Delete02Icon,
  FilterRemoveIcon,
  Edit02Icon,
  TextIcon,
  ArrowDown01Icon,
  ArrowUp01Icon,
  ArrowDown02Icon
} from 'hugeicons-react'

interface ToolbarProps {
  onExport: (format: 'txt' | 'csv' | 'xlsx') => void
  onImport: () => void
  onZoomIn: () => void
  onZoomOut: () => void
  onClearAll: () => void
  onRemoveDuplicates: () => void
  onAdvancedEdit: () => void
  onTextReplace: () => void
  onSort: (order: 'asc' | 'desc') => void
  disabled?: boolean
}

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 16px',
    borderBottom: '1px solid #1e293b',
    backgroundColor: '#0f172a'
  },
  button: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 12px',
    borderRadius: '6px',
    border: '1px solid #334155',
    backgroundColor: '#1e293b',
    color: '#cbd5e1',
    fontSize: '13px',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.2s',
    whiteSpace: 'nowrap' as const
  },
  iconButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '36px',
    height: '36px',
    borderRadius: '6px',
    border: '1px solid #334155',
    backgroundColor: '#1e293b',
    color: '#cbd5e1',
    cursor: 'pointer',
    transition: 'all 0.2s',
    position: 'relative' as const
  },
  divider: {
    width: '1px',
    height: '24px',
    backgroundColor: '#334155'
  }
}

export default function Toolbar({
  onExport,
  onImport,
  onZoomIn,
  onZoomOut,
  onClearAll,
  onRemoveDuplicates,
  onAdvancedEdit,
  onTextReplace,
  onSort,
  disabled = false
}: ToolbarProps) {
  const [showExportMenu, setShowExportMenu] = useState(false)

  return (
    <div style={styles.container}>
      {/* Export/Import */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => setShowExportMenu(!showExportMenu)}
          disabled={disabled}
          style={{
            ...styles.button,
            opacity: disabled ? 0.5 : 1,
            cursor: disabled ? 'not-allowed' : 'pointer'
          }}
          title="Export Titles"
          onMouseEnter={(e) => {
            if (!disabled) {
              e.currentTarget.style.backgroundColor = '#334155'
              e.currentTarget.style.borderColor = '#3b82f6'
              e.currentTarget.style.color = 'white'
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#1e293b'
            e.currentTarget.style.borderColor = '#334155'
            e.currentTarget.style.color = '#cbd5e1'
          }}
        >
          <Download01Icon size={16} />
          <span>Export</span>
          <ArrowDown02Icon size={14} />
        </button>

        {showExportMenu && !disabled && (
          <div
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              marginTop: '4px',
              backgroundColor: '#1e293b',
              border: '1px solid #334155',
              borderRadius: '6px',
              overflow: 'hidden',
              zIndex: 1000,
              minWidth: '140px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)'
            }}
          >
            {[
              { format: 'txt' as const, label: 'Text (.txt)' },
              { format: 'csv' as const, label: 'CSV (.csv)' },
              { format: 'xlsx' as const, label: 'Excel (.xlsx)' }
            ].map(({ format, label }) => (
              <button
                key={format}
                onClick={() => {
                  onExport(format)
                  setShowExportMenu(false)
                }}
                style={{
                  width: '100%',
                  padding: '10px 16px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: '#cbd5e1',
                  fontSize: '13px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#334155'
                  e.currentTarget.style.color = 'white'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent'
                  e.currentTarget.style.color = '#cbd5e1'
                }}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      <button
        onClick={onImport}
        style={styles.button}
        title="Import Titles"
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#334155'
          e.currentTarget.style.borderColor = '#3b82f6'
          e.currentTarget.style.color = 'white'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#1e293b'
          e.currentTarget.style.borderColor = '#334155'
          e.currentTarget.style.color = '#cbd5e1'
        }}
      >
        <Upload01Icon size={16} />
        <span>Import</span>
      </button>

      <div style={styles.divider} />

      {/* Zoom Controls */}
      <button
        onClick={onZoomIn}
        style={styles.iconButton}
        title="Zoom In"
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#334155'
          e.currentTarget.style.borderColor = '#3b82f6'
          e.currentTarget.style.color = 'white'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#1e293b'
          e.currentTarget.style.borderColor = '#334155'
          e.currentTarget.style.color = '#cbd5e1'
        }}
      >
        <ZoomIcon size={18} />
        <span style={{ fontSize: '10px', position: 'absolute', bottom: '2px', right: '2px' }}>+</span>
      </button>

      <button
        onClick={onZoomOut}
        style={styles.iconButton}
        title="Zoom Out"
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#334155'
          e.currentTarget.style.borderColor = '#3b82f6'
          e.currentTarget.style.color = 'white'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#1e293b'
          e.currentTarget.style.borderColor = '#334155'
          e.currentTarget.style.color = '#cbd5e1'
        }}
      >
        <ZoomIcon size={18} />
        <span style={{ fontSize: '10px', position: 'absolute', bottom: '2px', right: '2px' }}>-</span>
      </button>

      <div style={styles.divider} />

      {/* Text Replacement */}
      <button
        onClick={onTextReplace}
        disabled={disabled}
        style={{
          ...styles.button,
          opacity: disabled ? 0.5 : 1,
          cursor: disabled ? 'not-allowed' : 'pointer'
        }}
        title="Text Replacement"
        onMouseEnter={(e) => {
          if (!disabled) {
            e.currentTarget.style.backgroundColor = '#334155'
            e.currentTarget.style.borderColor = '#3b82f6'
            e.currentTarget.style.color = 'white'
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#1e293b'
          e.currentTarget.style.borderColor = '#334155'
          e.currentTarget.style.color = '#cbd5e1'
        }}
      >
        <TextIcon size={16} />
        <span>Replace Text</span>
      </button>

      {/* Advanced Edit */}
      <button
        onClick={onAdvancedEdit}
        disabled={disabled}
        style={{
          ...styles.button,
          opacity: disabled ? 0.5 : 1,
          cursor: disabled ? 'not-allowed' : 'pointer'
        }}
        title="Advanced Text Editor"
        onMouseEnter={(e) => {
          if (!disabled) {
            e.currentTarget.style.backgroundColor = '#334155'
            e.currentTarget.style.borderColor = '#3b82f6'
            e.currentTarget.style.color = 'white'
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#1e293b'
          e.currentTarget.style.borderColor = '#334155'
          e.currentTarget.style.color = '#cbd5e1'
        }}
      >
        <Edit02Icon size={16} />
        <span>Advanced Edit</span>
      </button>

      <div style={styles.divider} />

      {/* Sort Buttons */}
      <button
        onClick={() => onSort('asc')}
        disabled={disabled}
        style={{
          ...styles.iconButton,
          opacity: disabled ? 0.5 : 1,
          cursor: disabled ? 'not-allowed' : 'pointer'
        }}
        title="Sort A-Z"
        onMouseEnter={(e) => {
          if (!disabled) {
            e.currentTarget.style.backgroundColor = '#334155'
            e.currentTarget.style.borderColor = '#3b82f6'
            e.currentTarget.style.color = 'white'
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#1e293b'
          e.currentTarget.style.borderColor = '#334155'
          e.currentTarget.style.color = '#cbd5e1'
        }}
      >
        <ArrowUp01Icon size={18} />
      </button>

      <button
        onClick={() => onSort('desc')}
        disabled={disabled}
        style={{
          ...styles.iconButton,
          opacity: disabled ? 0.5 : 1,
          cursor: disabled ? 'not-allowed' : 'pointer'
        }}
        title="Sort Z-A"
        onMouseEnter={(e) => {
          if (!disabled) {
            e.currentTarget.style.backgroundColor = '#334155'
            e.currentTarget.style.borderColor = '#3b82f6'
            e.currentTarget.style.color = 'white'
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#1e293b'
          e.currentTarget.style.borderColor = '#334155'
          e.currentTarget.style.color = '#cbd5e1'
        }}
      >
        <ArrowDown01Icon size={18} />
      </button>

      <div style={styles.divider} />

      {/* Actions */}
      <button
        onClick={onRemoveDuplicates}
        disabled={disabled}
        style={{
          ...styles.button,
          opacity: disabled ? 0.5 : 1,
          cursor: disabled ? 'not-allowed' : 'pointer'
        }}
        title="Remove Duplicates"
        onMouseEnter={(e) => {
          if (!disabled) {
            e.currentTarget.style.backgroundColor = '#334155'
            e.currentTarget.style.borderColor = '#3b82f6'
            e.currentTarget.style.color = 'white'
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#1e293b'
          e.currentTarget.style.borderColor = '#334155'
          e.currentTarget.style.color = '#cbd5e1'
        }}
      >
        <FilterRemoveIcon size={16} />
        <span>Remove Duplicates</span>
      </button>

      <button
        onClick={onClearAll}
        disabled={disabled}
        style={{
          ...styles.button,
          opacity: disabled ? 0.5 : 1,
          cursor: disabled ? 'not-allowed' : 'pointer'
        }}
        title="Clear All Titles"
        onMouseEnter={(e) => {
          if (!disabled) {
            e.currentTarget.style.backgroundColor = '#7f1d1d'
            e.currentTarget.style.borderColor = '#dc2626'
            e.currentTarget.style.color = 'white'
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#1e293b'
          e.currentTarget.style.borderColor = '#334155'
          e.currentTarget.style.color = '#cbd5e1'
        }}
      >
        <Delete02Icon size={16} />
        <span>Clear All</span>
      </button>
    </div>
  )
}
