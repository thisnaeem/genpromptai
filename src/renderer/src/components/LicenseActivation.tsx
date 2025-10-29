import { useState } from 'react'
import { Key01Icon, SecurityIcon } from 'hugeicons-react'
import TitleBar from './TitleBar'

interface LicenseActivationProps {
  onActivated: () => void
}

const styles = {
  wrapper: {
    display: 'flex',
    flexDirection: 'column' as const,
    height: '100vh',
    backgroundColor: '#020617'
  },
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    background: 'linear-gradient(135deg, #020617 0%, #0f172a 100%)',
    padding: '24px'
  },
  card: {
    width: '100%',
    maxWidth: '480px',
    padding: '32px',
    borderRadius: '16px',
    border: '1px solid #334155',
    backgroundColor: '#0f172a',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)'
  },
  header: {
    textAlign: 'center' as const,
    marginBottom: '32px'
  },
  iconWrapper: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
    marginBottom: '16px'
  },
  title: {
    fontSize: '24px',
    fontWeight: 700,
    color: 'white',
    marginBottom: '8px'
  },
  subtitle: {
    fontSize: '14px',
    color: '#94a3b8'
  },

  errorBox: {
    padding: '12px 16px',
    borderRadius: '8px',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    fontSize: '13px',
    color: '#f87171',
    marginBottom: '16px',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '8px'
  },
  formGroup: {
    marginBottom: '16px'
  },
  label: {
    display: 'block',
    fontSize: '12px',
    fontWeight: 500,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
    color: '#94a3b8',
    marginBottom: '8px'
  },
  inputWrapper: {
    position: 'relative' as const
  },
  input: {
    width: '100%',
    padding: '12px 16px 12px 44px',
    borderRadius: '8px',
    border: '1px solid #334155',
    backgroundColor: '#020617',
    color: 'white',
    fontSize: '14px',
    transition: 'all 0.2s'
  },
  inputIcon: {
    position: 'absolute' as const,
    left: '14px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#64748b'
  },
  button: {
    width: '100%',
    padding: '16px 24px',
    marginTop: '8px',
    borderRadius: '8px',
    background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
    color: 'white',
    fontWeight: 700,
    fontSize: '14px',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
    boxShadow: '0 10px 15px -3px rgba(59, 130, 246, 0.3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px'
  },
  footer: {
    textAlign: 'center' as const,
    fontSize: '12px',
    color: '#64748b',
    marginTop: '24px'
  }
}

export default function LicenseActivation({ onActivated }: LicenseActivationProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [license, setLicense] = useState('')

  const handleActivate = async () => {
    setLoading(true)
    setError('')

    try {
      if (!license.trim()) {
        setError('Please enter a license key')
        setLoading(false)
        return
      }

      const result = await window.api.license.activate(license)

      if (result.success) {
        onActivated()
      } else {
        setError(result.error || 'Activation failed')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.wrapper}>
      <TitleBar />
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.header}>
            <div style={styles.iconWrapper}>
              <SecurityIcon size={32} color="white" />
            </div>
            <h1 style={styles.title}>License Activation</h1>
            <p style={styles.subtitle}>Enter your license key to continue</p>
          </div>

          {error && (
            <div style={styles.errorBox}>
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <div style={styles.formGroup}>
            <label style={styles.label}>License Key</label>
            <div style={styles.inputWrapper}>
              <div style={styles.inputIcon}>
                <Key01Icon size={20} />
              </div>
              <input
                type="text"
                value={license}
                onChange={(e) => setLicense(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleActivate()}
                placeholder="Enter your license key"
                style={styles.input}
                autoFocus
              />
            </div>
          </div>

          <button
            onClick={handleActivate}
            disabled={loading}
            style={{
              ...styles.button,
              opacity: loading ? 0.5 : 1,
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.background = 'linear-gradient(to right, #2563eb, #7c3aed)'
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'linear-gradient(to right, #3b82f6, #8b5cf6)'
            }}
          >
            {loading ? (
              <>
                <div
                  style={{
                    width: '20px',
                    height: '20px',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    borderTop: '2px solid white',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                  }}
                />
                Activating...
              </>
            ) : (
              <>
                <SecurityIcon size={20} />
                Activate License
              </>
            )}
          </button>

        
        </div>
      </div>
    </div>
  )
}
