import { useState } from 'react'
import { Cancel01Icon } from 'hugeicons-react'

interface TextReplacementDialogProps {
  onApply: (findText: string, replaceText: string, deleteMode: boolean) => void
  onClose: () => void
}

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
  dialog: {
    width: '500px',
    backgroundColor: '#0f172a',
    borderRadius: '12px',
    border: '1px solid #334155',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '20px 24px',
    borderBottom: '1px solid #1e293b'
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
    padding: '24px'
  },
  label: {
    display: 'block',
    fontSize: '13px',
    fontWeight: 600,
    color: '#cbd5e1',
    marginBottom: '8px'
  },
  input: {
    width: '100%',
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid #334155',
    backgroundColor: '#020617',
    color: 'white',
    fontSize: '14px',
    marginBottom: '16px'
  },
  radioGroup: {
    display: 'flex',
    gap: '16px',
    marginBottom: '16px'
  },
  radioLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    color: '#cbd5e1'
  },
  footer: {
    display: 'flex',
    gap: '12px',
    padding: '20px 24px',
    borderTop: '1px solid #1e293b'
  },
  button: {
    flex: 1,
    padding: '10px 20px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s',
    border: 'none'
  }
}

export default function TextReplacementDialog({ onApply, onClose }: TextReplacementDialogProps) {
  const [findText, setFindText] = useState('')
  const [replaceText, setReplaceText] = useState('')
  const [mode, setMode] = useState<'replace' | 'delete'>('replace')

  const handleApply = () => {
    if (!findText) return
    onApply(findText, replaceText, mode === 'delete')
    onClose()
  }

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.dialog} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <h2 style={styles.title}>Text Replacement</h2>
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

        <div style={styles.content}>
          <label style={styles.label}>Text to find:</label>
          <input
            type="text"
            value={findText}
            onChange={(e) => setFindText(e.target.value)}
            placeholder="Enter text to find..."

            style={styles.input}
            autoFocus
          />

          <div style={styles.radioGroup}>
            <label style={styles.radioLabel}>
              <input
                type="radio"
                checked={mode === 'replace'}
                onChange={() => setMode('replace')}
                style={{ width: '16px', height: '16px', cursor: 'pointer' }}
              />
              Replace with:
            </label>
            <label style={styles.radioLabel}>
              <input
                type="radio"
                checked={mode === 'delete'}
                onChange={() => setMode('delete')}
                style={{ width: '16px', height: '16px', cursor: 'pointer' }}
              />
              Delete text
            </label>
          </div>

          {mode === 'replace' && (
            <>
              <label style={styles.label}>Replacement text:</label>
              <input
                type="text"
                value={replaceText}
                onChange={(e) => setReplaceText(e.target.value)}
                placeholder="Enter replacement text..."
                style={styles.input}
              />
            </>
          )}
        </div>

        <div style={styles.footer}>
          <button
            onClick={handleApply}
            disabled={!findText}
            style={{
              ...styles.button,
              backgroundColor: '#3b82f6',
              color: 'white',
              opacity: !findText ? 0.5 : 1,
              cursor: !findText ? 'not-allowed' : 'pointer'
            }}
            onMouseEnter={(e) => {
              if (findText) {
                e.currentTarget.style.backgroundColor = '#2563eb'
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#3b82f6'
            }}
          >
            Apply
          </button>
          <button
            onClick={onClose}
            style={{
              ...styles.button,
              backgroundColor: '#1e293b',
              color: '#cbd5e1',
              border: '1px solid #334155'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#334155'
              e.currentTarget.style.color = 'white'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#1e293b'
              e.currentTarget.style.color = '#cbd5e1'
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}
