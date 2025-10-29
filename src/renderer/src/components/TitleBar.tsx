import { MinusSignIcon, Maximize01Icon, Cancel01Icon } from 'hugeicons-react'
import logo from '../assets/logo.png'

const styles = {
  container: {
    display: 'flex',
    height: '32px',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: '1px solid #1e293b',
    backgroundColor: '#020617'
  },
  leftSide: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '0 12px',
    userSelect: 'none' as const
  },
  logo: {
    width: '20px',
    height: '20px',
    objectFit: 'contain' as const
  },
  appName: {
    fontSize: '14px',
    fontWeight: 600,
    color: 'white'
  },
  subtitle: {
    fontSize: '12px',
    color: '#64748b'
  },
  controls: {
    display: 'flex',
    height: '100%'
  },
  controlButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '48px',
    height: '100%',
    backgroundColor: 'transparent',
    color: '#94a3b8',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s'
  }
}

export default function TitleBar() {
  const handleMinimize = () => {
    window.api.windowMinimize()
  }

  const handleMaximize = () => {
    window.api.windowMaximize()
  }

  const handleClose = () => {
    window.api.windowClose()
  }

  return (
    <div style={styles.container}>
      {/* Left side - App name and icon */}
      <div style={{ ...styles.leftSide, WebkitAppRegion: 'drag' } as any}>
        <img src={logo} alt="GenPrompt AI" style={styles.logo} />
        <span style={styles.appName}>GenPrompt AI</span>
        <span style={styles.subtitle}>- AI-Powered Prompt Generator</span>
      </div>

      {/* Right side - Window controls */}
      <div style={{ ...styles.controls, WebkitAppRegion: 'no-drag' } as any}>
        <button
          onClick={handleMinimize}
          style={styles.controlButton}
          aria-label="Minimize"
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#1e293b'
            e.currentTarget.style.color = 'white'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent'
            e.currentTarget.style.color = '#94a3b8'
          }}
        >
          <MinusSignIcon size={14} />
        </button>
        <button
          onClick={handleMaximize}
          style={styles.controlButton}
          aria-label="Maximize"
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#1e293b'
            e.currentTarget.style.color = 'white'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent'
            e.currentTarget.style.color = '#94a3b8'
          }}
        >
          <Maximize01Icon size={14} />
        </button>
        <button
          onClick={handleClose}
          style={styles.controlButton}
          aria-label="Close"
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#dc2626'
            e.currentTarget.style.color = 'white'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent'
            e.currentTarget.style.color = '#94a3b8'
          }}
        >
          <Cancel01Icon size={14} />
        </button>
      </div>
    </div>
  )
}
