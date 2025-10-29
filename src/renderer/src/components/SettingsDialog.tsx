import { useState, useEffect } from 'react'
import { Cancel01Icon, Key01Icon } from 'hugeicons-react'

interface SettingsDialogProps {
  onClose: () => void
  onSave: (apiKey: string) => void
  currentApiKey: string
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
    marginBottom: '12px'
  },
  infoBox: {
    padding: '12px 16px',
    borderRadius: '8px',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    border: '1px solid rgba(59, 130, 246, 0.3)',
    fontSize: '12px',
    color: '#93c5fd',
    lineHeight: '1.5',
    marginTop: '12px'
  },
  link: {
    color: '#3b82f6',
    textDecoration: 'underline'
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

export default function SettingsDialog({ onClose, onSave, currentApiKey }: SettingsDialogProps) {
  const [apiKey, setApiKey] = useState(currentApiKey)

  useEffect(() => {
    setApiKey(currentApiKey)
  }, [currentApiKey])

  const handleSave = () => {
    onSave(apiKey.trim())
    onClose()
  }

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.dialog} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <h2 style={styles.title}>Settings</h2>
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Key01Icon size={24} color="#8b5cf6" />
            <h3 style={{ fontSize: '16px', fontWeight: 600, color: 'white' }}>Gemini API Configuration</h3>
          </div>

          <label style={styles.label}>Gemini API Key</label>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Enter your Gemini API key..."
            style={styles.input}
          />

          <div style={styles.infoBox}>
            <p>
              🔑 Get your free Gemini API key from{' '}
              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noopener noreferrer"
                style={styles.link}
              >
                Google AI Studio
              </a>
            </p>
            <p style={{ marginTop: '8px' }}>
              Your API key is stored locally and never shared.
            </p>
          </div>
        </div>

        <div style={styles.footer}>
          <button
            onClick={handleSave}
            style={{
              ...styles.button,
              backgroundColor: '#8b5cf6',
              color: 'white'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#7c3aed'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#8b5cf6'
            }}
          >
            Save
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
