import { useState } from 'react'
import CustomSelect from './CustomSelect'
import CustomCheckbox from './CustomCheckbox'
import { ArrowLeft01Icon, ArrowRight01Icon, Image02Icon } from 'hugeicons-react'

interface StylePanelProps {
  onStyleApply: (style: StyleConfig) => void
  onStyleReset?: () => void
}

interface StyleConfig {
  category: string
  style: string
  midjourney: boolean
  aspectRatio: string
}

const STYLE_CATEGORIES = ['Photography', 'Painting', 'Digital Art', 'Abstract', 'Nature', '3D']
const ASPECT_RATIOS = ['--ar 16:9', '--ar 4:3', '--ar 2:1', '--ar 1:1', '--ar 9:16']

// Preview images for each category using Pexels
const CATEGORY_PREVIEWS: Record<string, string> = {
  Photography: 'https://images.pexels.com/photos/1366630/pexels-photo-1366630.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
  Painting: 'https://images.pexels.com/photos/1269968/pexels-photo-1269968.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
  'Digital Art': 'https://images.pexels.com/photos/1629236/pexels-photo-1629236.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
  Abstract: 'https://images.pexels.com/photos/2693212/pexels-photo-2693212.png?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
  Nature: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
  '3D': 'https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop'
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
  label: {
    fontSize: '12px',
    fontWeight: 500,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
    color: '#94a3b8',
    marginBottom: '8px',
    display: 'block'
  },
  select: {
    width: '100%',
    padding: '10px 16px',
    borderRadius: '8px',
    border: '1px solid #334155',
    backgroundColor: '#0f172a',
    color: 'white',
    fontSize: '14px'
  },
  button: {
    padding: '10px 16px',
    borderRadius: '8px',
    border: 'none',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  primaryButton: {
    flex: 1,
    padding: '14px 24px',
    borderRadius: '8px',
    background: 'linear-gradient(to right, #3b82f6, #2563eb)',
    color: 'white',
    fontWeight: 'bold',
    fontSize: '14px',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
    boxShadow: '0 10px 15px -3px rgba(147, 51, 234, 0.3)'
  },
  divider: {
    height: '1px',
    backgroundColor: '#1e293b'
  }
}

export default function StylePanel({ onStyleApply, onStyleReset }: StylePanelProps) {
  const [category, setCategory] = useState('Photography')
  const [styleIndex, setStyleIndex] = useState(0)
  const [midjourney, setMidjourney] = useState(false)
  const [aspectRatio, setAspectRatio] = useState('--ar 16:9')

  // Get the actual style name based on category and index
  const getStyleName = () => {
    if (category === 'Photography') {
      return styleIndex === 0 ? '(1)Photography' : `Photography ${styleIndex + 1}`
    } else if (category === 'Painting') {
      return styleIndex === 0 ? '(1)Oil Painting' : `Painting ${styleIndex + 1}`
    } else {
      return `${category} ${styleIndex + 1}`
    }
  }

  const getMaxStyles = () => {
    if (category === 'Photography') return 20
    return 10
  }

  const handleApply = () => {
    onStyleApply({
      category,
      style: getStyleName(),
      midjourney,
      aspectRatio
    })
  }

  const handleReset = () => {
    if (onStyleReset) {
      onStyleReset()
    }
  }

  const navigateStyle = (direction: number) => {
    setStyleIndex((prev) => {
      const maxStyles = getMaxStyles()
      const newIndex = prev + direction
      if (newIndex < 0) return maxStyles - 1
      if (newIndex >= maxStyles) return 0
      return newIndex
    })
  }

  return (
    <div style={styles.container}>
      <div>
        <h2 style={styles.heading}>AI Art Styles</h2>
      </div>

      {/* Category Selection */}
      <div>
        <label style={styles.label}>Style Category</label>
        <CustomSelect
          value={category}
          onChange={(val) => {
            setCategory(val)
            setStyleIndex(0)
          }}
          options={STYLE_CATEGORIES}
        />
      </div>

      {/* Style Navigation */}
      <div>
        <label style={styles.label}>Style Variant</label>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={() => navigateStyle(-1)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '44px',
              height: '44px',
              borderRadius: '8px',
              backgroundColor: '#1e293b',
              color: '#94a3b8',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#334155'
              e.currentTarget.style.color = 'white'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#1e293b'
              e.currentTarget.style.color = '#94a3b8'
            }}
          >
            <ArrowLeft01Icon size={20} />
          </button>
          <div
            style={{
              flex: 1,
              padding: '10px 16px',
              borderRadius: '8px',
              border: '1px solid #334155',
              backgroundColor: '#0f172a',
              textAlign: 'center',
              fontSize: '14px',
              fontWeight: 600,
              color: 'white'
            }}
          >
            {getStyleName()}
          </div>
          <button
            onClick={() => navigateStyle(1)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '44px',
              height: '44px',
              borderRadius: '8px',
              backgroundColor: '#1e293b',
              color: '#94a3b8',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#334155'
              e.currentTarget.style.color = 'white'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#1e293b'
              e.currentTarget.style.color = '#94a3b8'
            }}
          >
            <ArrowRight01Icon size={20} />
          </button>
        </div>
      </div>

      {/* Style Preview */}
      <div
        style={{
          borderRadius: '8px',
          border: '1px solid #334155',
          backgroundColor: '#0f172a',
          overflow: 'hidden'
        }}
      >
        <img
          src={CATEGORY_PREVIEWS[category]}
          alt={`${category} preview`}
          style={{
            width: '100%',
            aspectRatio: '16/9',
            objectFit: 'cover',
            display: 'block'
          }}
          onError={(e) => {
            const target = e.currentTarget as HTMLImageElement
            target.style.display = 'none'
            const fallback = target.nextElementSibling as HTMLElement
            if (fallback) fallback.style.display = 'flex'
          }}
        />
        <div
          style={{
            aspectRatio: '16/9',
            background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
            display: 'none',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '32px'
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <Image02Icon size={64} color="#475569" style={{ margin: '0 auto' }} />
            <p style={{ marginTop: '8px', fontSize: '12px', color: '#64748b' }}>
              {category} Preview
            </p>
          </div>
        </div>
      </div>

      <div style={styles.divider} />

      {/* MidJourney Options */}
      <div
        style={{
          padding: '16px',
          borderRadius: '8px',
          border: '1px solid #334155',
          backgroundColor: '#0f172a'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
          <div style={{ paddingTop: '2px' }}>
            <CustomCheckbox checked={midjourney} onChange={setMidjourney} label="" />
          </div>
          <div style={{ flex: 1 }}>
            <span style={{ fontSize: '14px', fontWeight: 600, color: 'white', display: 'block' }}>
              MidJourney Format
            </span>
            <p style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>Add /imagine prompt wrapper</p>
          </div>
        </div>

        {midjourney && (
          <div style={{ marginTop: '16px' }}>
            <label style={styles.label}>Aspect Ratio</label>
            <CustomSelect value={aspectRatio} onChange={setAspectRatio} options={ASPECT_RATIOS} />
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div style={{ marginTop: 'auto', display: 'flex', gap: '8px' }}>
        <button
          onClick={handleApply}
          style={styles.primaryButton}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'linear-gradient(to right, #2563eb, #1d4ed8)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'linear-gradient(to right, #3b82f6, #2563eb)'
          }}
        >
          Apply Style
        </button>
        <button
          onClick={handleReset}
          style={{
            padding: '14px 24px',
            borderRadius: '8px',
            border: '1px solid #334155',
            backgroundColor: '#0f172a',
            color: '#94a3b8',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#1e293b'
            e.currentTarget.style.color = 'white'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#0f172a'
            e.currentTarget.style.color = '#94a3b8'
          }}
        >
          Reset
        </button>
      </div>
    </div>
  )
}
