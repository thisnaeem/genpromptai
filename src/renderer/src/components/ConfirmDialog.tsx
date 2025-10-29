import { AlertDiamondIcon } from 'hugeicons-react'

interface ConfirmDialogProps {
  title: string
  message: string
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmDialog({ title, message, onConfirm, onCancel }: ConfirmDialogProps) {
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
      zIndex: 2000
    },
    dialog: {
      width: '400px',
      backgroundColor: '#0f172a',
      borderRadius: '12px',
      border: '1px solid #334155',
      overflow: 'hidden'
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '20px 24px',
      borderBottom: '1px solid #1e293b'
    },
    icon: {
      color: '#f59e0b'
    },
    title: {
      fontSize: '18px',
      fontWeight: 600,
      color: 'white'
    },
    content: {
      padding: '20px 24px',
      fontSize: '14px',
      color: '#cbd5e1',
      lineHeight: '1.6'
    },
    footer: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: '12px',
      padding: '16px 24px',
      borderTop: '1px solid #1e293b',
      backgroundColor: '#020617'
    },
    button: {
      padding: '10px 24px',
      borderRadius: '6px',
      fontSize: '14px',
      fontWeight: 600,
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.2s'
    },
    cancelButton: {
      backgroundColor: '#1e293b',
      color: '#cbd5e1',
      border: '1px solid #334155'
    },
    confirmButton: {
      background: 'linear-gradient(to right, #dc2626, #b91c1c)',
      color: 'white'
    }
  }

  return (
    <div style={styles.overlay} onClick={onCancel}>
      <div style={styles.dialog} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <AlertDiamondIcon size={24} style={styles.icon} />
          <h3 style={styles.title}>{title}</h3>
        </div>
        <div style={styles.content}>{message}</div>
        <div style={styles.footer}>
          <button
            onClick={onCancel}
            style={{ ...styles.button, ...styles.cancelButton }}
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
            onClick={onConfirm}
            style={{ ...styles.button, ...styles.confirmButton }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'linear-gradient(to right, #b91c1c, #991b1b)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'linear-gradient(to right, #dc2626, #b91c1c)'
            }}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  )
}
