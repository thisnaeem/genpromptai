import { FileSearchIcon, PaintBrush01Icon, Settings02Icon, AiNetworkIcon } from 'hugeicons-react'

interface SidebarProps {
  activeTab: 'search' | 'style' | 'ai' | 'settings'
  onTabChange: (tab: 'search' | 'style' | 'ai' | 'settings') => void
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    gap: '8px',
    height: '100%',
    width: '64px',
    borderRight: '1px solid rgba(51, 65, 85, 0.5)',
    backgroundColor: '#020617',
    padding: '16px 0'
  },
  tabButton: (isActive: boolean, isAI?: boolean) => ({
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    gap: '4px',
    width: '56px',
    height: '56px',
    borderRadius: '8px',
    backgroundColor: isActive ? (isAI ? '#8b5cf6' : '#3b82f6') : 'transparent',
    color: isActive ? 'white' : '#94a3b8',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
    boxShadow: isActive
      ? isAI
        ? '0 10px 15px -3px rgba(139, 92, 246, 0.5)'
        : '0 10px 15px -3px rgba(59, 130, 246, 0.5)'
      : 'none'
  }),
  tabLabel: {
    fontSize: '10px',
    fontWeight: 500
  },
  spacer: {
    flex: 1
  },
  settingsButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '40px',
    height: '40px',
    borderRadius: '8px',
    backgroundColor: 'transparent',
    color: '#94a3b8',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s'
  }
}

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <div style={styles.container}>
      {/* Prompt Tab */}
      <button
        onClick={() => onTabChange('search')}
        style={styles.tabButton(activeTab === 'search')}
        title="Prompt Extractor"
        onMouseEnter={(e) => {
          if (activeTab !== 'search') {
            e.currentTarget.style.backgroundColor = '#1e293b'
            e.currentTarget.style.color = '#3b82f6'
          }
        }}
        onMouseLeave={(e) => {
          if (activeTab !== 'search') {
            e.currentTarget.style.backgroundColor = 'transparent'
            e.currentTarget.style.color = '#94a3b8'
          }
        }}
      >
        <FileSearchIcon size={20} />
        <span style={styles.tabLabel}>Prompt</span>
      </button>

      {/* AI Prompt Tab */}
      <button
        onClick={() => onTabChange('ai')}
        style={styles.tabButton(activeTab === 'ai', true)}
        title="AI Prompt Generator"
        onMouseEnter={(e) => {
          if (activeTab !== 'ai') {
            e.currentTarget.style.backgroundColor = '#1e293b'
            e.currentTarget.style.color = '#8b5cf6'
          }
        }}
        onMouseLeave={(e) => {
          if (activeTab !== 'ai') {
            e.currentTarget.style.backgroundColor = 'transparent'
            e.currentTarget.style.color = '#94a3b8'
          }
        }}
      >
        <AiNetworkIcon size={20} />
        <span style={styles.tabLabel}>AI Prompt</span>
      </button>

      {/* Style Tab */}
      <button
        onClick={() => onTabChange('style')}
        style={styles.tabButton(activeTab === 'style')}
        title="Styles"
        onMouseEnter={(e) => {
          if (activeTab !== 'style') {
            e.currentTarget.style.backgroundColor = '#1e293b'
            e.currentTarget.style.color = '#3b82f6'
          }
        }}
        onMouseLeave={(e) => {
          if (activeTab !== 'style') {
            e.currentTarget.style.backgroundColor = 'transparent'
            e.currentTarget.style.color = '#94a3b8'
          }
        }}
      >
        <PaintBrush01Icon size={20} />
        <span style={styles.tabLabel}>Style</span>
      </button>

      {/* Spacer */}
      <div style={styles.spacer} />

      {/* Settings */}
      <button
        onClick={() => onTabChange('settings')}
        style={{
          ...styles.settingsButton,
          backgroundColor: activeTab === 'settings' ? '#3b82f6' : 'transparent',
          color: activeTab === 'settings' ? 'white' : '#94a3b8',
          boxShadow: activeTab === 'settings' ? '0 10px 15px -3px rgba(59, 130, 246, 0.5)' : 'none'
        }}
        title="Settings"
        onMouseEnter={(e) => {
          if (activeTab !== 'settings') {
            e.currentTarget.style.backgroundColor = '#1e293b'
            e.currentTarget.style.color = '#3b82f6'
          }
        }}
        onMouseLeave={(e) => {
          if (activeTab !== 'settings') {
            e.currentTarget.style.backgroundColor = 'transparent'
            e.currentTarget.style.color = '#94a3b8'
          }
        }}
      >
        <Settings02Icon size={20} />
      </button>
    </div>
  )
}
