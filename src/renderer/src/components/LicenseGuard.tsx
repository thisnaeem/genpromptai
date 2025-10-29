import { useState, useEffect, ReactNode } from 'react'
import { Loading03Icon } from 'hugeicons-react'
import LicenseActivation from './LicenseActivation'
import TitleBar from './TitleBar'

interface LicenseGuardProps {
  children: ReactNode
}

const styles = {
  wrapper: {
    display: 'flex',
    flexDirection: 'column' as const,
    height: '100vh',
    backgroundColor: '#020617'
  },
  loadingContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    background: 'linear-gradient(135deg, #020617 0%, #0f172a 100%)'
  },
  loadingContent: {
    textAlign: 'center' as const
  },
  loadingText: {
    marginTop: '16px',
    fontSize: '14px',
    color: '#94a3b8'
  }
}

export default function LicenseGuard({ children }: LicenseGuardProps) {
  const [isActivated, setIsActivated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    checkLicense()
  }, [])

  const checkLicense = async () => {
    try {
      const initResult = await window.api.license.initialize()

      if (initResult.success && initResult.isValid) {
        setIsActivated(true)
      } else {
        setIsActivated(false)
      }
    } catch (error) {
      console.error('License check failed:', error)
      setIsActivated(false)
    } finally {
      setIsLoading(false)
    }
  }

  const handleActivated = () => {
    setIsActivated(true)
  }

  if (isLoading) {
    return (
      <div style={styles.wrapper}>
        <TitleBar />
        <div style={styles.loadingContainer}>
          <div style={styles.loadingContent}>
            <Loading03Icon size={64} color="#3b82f6" className="animate-spin" style={{ margin: '0 auto' }} />
            <p style={styles.loadingText}>Checking license...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!isActivated) {
    return <LicenseActivation onActivated={handleActivated} />
  }

  return <>{children}</>
}
