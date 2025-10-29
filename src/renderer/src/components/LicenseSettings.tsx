import { useState, useEffect } from 'react'
import {
  SecurityIcon,
  CheckmarkCircle02Icon,
  Cancel01Icon,
  Key01Icon,
  Loading03Icon,
  Logout01Icon,
  AlertCircleIcon
} from 'hugeicons-react'

interface LicenseInfo {
  isValid: boolean
  license?: string
  username?: string
  subscription?: string
  expiresAt?: string
  createdAt?: string
  lastLogin?: string
  hwid?: string
  ip?: string
  daysRemaining?: number
  subscriptions?: Array<{
    subscription: string
    key: string
    expiry: string
    timeleft: number
  }>
}

const styles = {
  loadingContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '200px'
  },
  noLicenseContainer: {
    textAlign: 'center' as const,
    padding: '32px 16px'
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '16px',
    flexWrap: 'wrap' as const,
    gap: '12px'
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  iconBox: {
    padding: '10px',
    borderRadius: '8px',
    backgroundColor: 'rgba(34, 197, 94, 0.1)'
  },
  headerTitle: {
    fontSize: '16px',
    fontWeight: 600,
    color: 'white',
    marginBottom: '2px'
  },
  headerSubtitle: {
    fontSize: '12px',
    color: '#94a3b8'
  },
  button: {
    padding: '8px 14px',
    borderRadius: '8px',
    fontSize: '12px',
    fontWeight: 600,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: '#ef4444',
    color: 'white'
  },
  errorBox: {
    padding: '10px 14px',
    borderRadius: '8px',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    fontSize: '12px',
    color: '#f87171',
    marginBottom: '12px',
    display: 'flex',
    alignItems: 'flex-start',
    gap: '8px'
  },
  statusCard: {
    padding: '20px',
    borderRadius: '12px',
    border: '1px solid #334155',
    backgroundColor: '#0f172a'
  },
  statusHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '20px',
    gap: '16px'
  },
  statusLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flex: 1,
    minWidth: 0
  },
  statusTitle: {
    fontSize: '15px',
    fontWeight: 600,
    color: 'white'
  },
  statusSubtitle: {
    fontSize: '12px',
    color: '#94a3b8'
  },
  statusRight: {
    textAlign: 'right' as const,
    flexShrink: 0
  },
  daysRemaining: (daysRemaining?: number) => ({
    fontSize: '32px',
    fontWeight: 700,
    lineHeight: 1,
    color: !daysRemaining ? '#ef4444' : daysRemaining < 7 ? '#f97316' : daysRemaining < 30 ? '#eab308' : '#22c55e'
  }),
  daysLabel: {
    fontSize: '12px',
    color: '#94a3b8',
    marginTop: '4px'
  },
  licenseKeyBox: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    padding: '16px',
    borderRadius: '8px',
    backgroundColor: '#020617'
  },
  infoLabel: {
    fontSize: '11px',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
    color: '#64748b',
    marginBottom: '6px'
  },
  infoValue: {
    fontSize: '13px',
    color: 'white',
    fontFamily: 'monospace',
    wordBreak: 'break-all' as const,
    lineHeight: 1.5
  }
}

export default function LicenseSettings() {
  const [licenseInfo, setLicenseInfo] = useState<LicenseInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadLicenseInfo()
  }, [])

  const loadLicenseInfo = async () => {
    setLoading(true)
    setError('')

    try {
      const result = await window.api.license.getDetailedInfo()
      if (result.success) {
        setLicenseInfo(result.data)
      } else {
        setError(result.error || 'Failed to load license info')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleDeactivate = async () => {
    if (!confirm('Are you sure you want to deactivate your license? The app will restart.')) {
      return
    }

    try {
      const result = await window.api.license.deactivate()
      if (result.success) {
        // Restart the app to show license activation screen
        window.api.appRestart()
      } else {
        setError(result.error || 'Deactivation failed')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    }
  }

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <Loading03Icon size={32} color="#3b82f6" className="animate-spin" />
      </div>
    )
  }

  if (!licenseInfo?.isValid) {
    return (
      <div style={styles.noLicenseContainer}>
        <Cancel01Icon size={64} color="#ef4444" style={{ margin: '0 auto 16px' }} />
        <h3 style={{ fontSize: '18px', fontWeight: 600, color: 'white', marginBottom: '8px' }}>
          No Active License
        </h3>
        <p style={{ fontSize: '14px', color: '#94a3b8' }}>
          Please activate your license to continue
        </p>
      </div>
    )
  }

  return (
    <div>
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <div style={styles.iconBox}>
            <SecurityIcon size={20} color="#22c55e" />
          </div>
          <div>
            <h2 style={styles.headerTitle}>License Information</h2>
            <p style={styles.headerSubtitle}>Your license is active and valid</p>
          </div>
        </div>
        <button
          onClick={handleDeactivate}
          style={styles.button}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#dc2626'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#ef4444'
          }}
        >
          <Logout01Icon size={14} />
          Deactivate
        </button>
      </div>

      {error && (
        <div style={styles.errorBox}>
          <AlertCircleIcon size={18} />
          <span>{error}</span>
        </div>
      )}

      <div style={styles.statusCard}>
        <div style={styles.statusHeader}>
          <div style={styles.statusLeft}>
            <CheckmarkCircle02Icon size={28} color="#22c55e" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <h3 style={styles.statusTitle}>Active License</h3>
              <p style={styles.statusSubtitle}>default</p>
            </div>
          </div>
          <div style={styles.statusRight}>
            <p style={styles.daysRemaining(licenseInfo.daysRemaining)}>
              {licenseInfo.daysRemaining || 0}
            </p>
            <p style={styles.daysLabel}>days remaining</p>
          </div>
        </div>

        <div style={styles.licenseKeyBox}>
          <Key01Icon size={20} color="#3b82f6" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={styles.infoLabel}>License Key</p>
            <p style={styles.infoValue}>{licenseInfo.license || 'N/A'}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
