import { useState, useEffect } from 'react'
import { Key01Icon, CheckmarkCircle02Icon } from 'hugeicons-react'
import LicenseSettings from './LicenseSettings'

interface SettingsPanelProps {
  apiKey: string
  onSave: (apiKey: string) => void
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
  section: {
    padding: '20px',
    borderRadius: '12px',
    border: '1px solid #334155',
    backgroundColor: '#0f172a'
  },
  sectionHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '16px'
  },
  sectionTitle: {
    fontSize: '16px',
    fontWeight: 600,
    color: 'white'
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
  button: {
    width: '100%',
    padding: '12px 20px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s',
    border: 'none',
    backgroundColor: '#3b82f6',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px'
  },
  successMessage: {
    padding: '12px 16px',
    borderRadius: '8px',
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    border: '1px solid rgba(34, 197, 94, 0.3)',
    fontSize: '13px',
    color: '#4ade80',
    textAlign: 'center' as const
  }
}

export default function SettingsPanel({ apiKey, onSave }: SettingsPanelProps) {
  const [localApiKey, setLocalApiKey] = useState(apiKey)
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    setLocalApiKey(apiKey)
  }, [apiKey])

  const handleSave = () => {
    onSave(localApiKey.trim())
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  return (
    <div style={styles.container}>
      <div>
        <h2 style={styles.heading}>Settings</h2>
      </div>

      {/* License Section */}
      <div style={styles.section}>
        <LicenseSettings />
      </div>

      {/* API Configuration Section */}
      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <Key01Icon size={24} color="#8b5cf6" />
          <h3 style={styles.sectionTitle}>Gemini API Configuration</h3>
        </div>

        <label style={styles.label}>API Key</label>
        <input
          type="password"
          value={localApiKey}
          onChange={(e) => setLocalApiKey(e.target.value)}
          placeholder="Enter your Gemini API key..."
          style={styles.input}
        />

        <button
          onClick={handleSave}
          style={styles.button}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#2563eb'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#3b82f6'
          }}
        >
          <CheckmarkCircle02Icon size={18} />
          Save API Key
        </button>

        {showSuccess && (
          <div style={{ ...styles.successMessage, marginTop: '12px' }}>
            ✓ API key saved successfully!
          </div>
        )}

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

      {/* App Info Section */}
      <div style={styles.section}>
        <h3 style={{ ...styles.sectionTitle, marginBottom: '12px' }}>About</h3>
        <div style={{ fontSize: '13px', color: '#94a3b8', lineHeight: '1.6' }}>
          <p><strong style={{ color: '#cbd5e1' }}>GenPrompt AI</strong></p>
          <p style={{ marginTop: '4px' }}>Version 1.0.1</p>
          <p style={{ marginTop: '12px', color: '#64748b' }}>
            A powerful tool for generating and styling AI image prompts.
          </p>
        </div>
      </div>
    </div>
  )
}
