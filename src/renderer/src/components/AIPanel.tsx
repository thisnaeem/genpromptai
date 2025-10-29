import { useState } from 'react'
import { AiNetworkIcon, Image02Icon, Cancel01Icon } from 'hugeicons-react'

interface ImageItem {
  id: string
  base64: string
  preview: string
  count: number
}

interface AIPanelProps {
  onGenerate: (prompt: string, images: ImageItem[], textCount: number) => void
  isGenerating: boolean
  progress: number
  apiKeyConfigured: boolean
  onOpenSettings: () => void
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
  textarea: {
    width: '100%',
    minHeight: '120px',
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid #334155',
    backgroundColor: '#0f172a',
    color: 'white',
    fontSize: '14px',
    resize: 'vertical' as const,
    fontFamily: 'inherit'
  },
  input: {
    width: '100%',
    padding: '10px 16px',
    borderRadius: '8px',
    border: '1px solid #334155',
    backgroundColor: '#0f172a',
    color: 'white',
    fontSize: '14px'
  },
  primaryButton: {
    width: '100%',
    padding: '16px 24px',
    marginTop: '8px',
    borderRadius: '8px',
    background: 'linear-gradient(to right, #8b5cf6, #7c3aed)',
    color: 'white',
    fontWeight: 'bold',
    fontSize: '14px',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
    boxShadow: '0 10px 15px -3px rgba(139, 92, 246, 0.3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px'
  },
  warningBox: {
    padding: '12px 16px',
    borderRadius: '8px',
    backgroundColor: 'rgba(251, 191, 36, 0.1)',
    border: '1px solid rgba(251, 191, 36, 0.3)',
    fontSize: '13px',
    color: '#fbbf24',
    lineHeight: '1.5'
  },
  linkButton: {
    color: '#3b82f6',
    textDecoration: 'underline',
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    padding: 0,
    font: 'inherit'
  }
}

export default function AIPanel({ onGenerate, isGenerating, progress, apiKeyConfigured, onOpenSettings }: AIPanelProps) {
  const [prompt, setPrompt] = useState('')
  const [textModeCount, setTextModeCount] = useState(100)
  const [images, setImages] = useState<ImageItem[]>([])
  const [promptsPerImage, setPromptsPerImage] = useState(3)

  const handleImageSelect = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.multiple = true
    input.onchange = (e) => {
      const files = Array.from((e.target as HTMLInputElement).files || [])
      
      files.forEach((file) => {
        const reader = new FileReader()
        reader.onload = (event) => {
          const base64Full = event.target?.result as string
          const base64 = base64Full.split(',')[1]
          
          setImages((prev) => [
            ...prev,
            {
              id: `${Date.now()}-${Math.random()}`,
              base64,
              preview: base64Full,
              count: promptsPerImage
            }
          ])
        }
        reader.readAsDataURL(file)
      })
    }
    input.click()
  }

  const handleRemoveImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id))
  }

  const handlePromptsPerImageChange = (count: number) => {
    const newCount = Math.min(100, Math.max(1, count))
    setPromptsPerImage(newCount)
    // Update all existing images
    setImages((prev) => prev.map((img) => ({ ...img, count: newCount })))
  }

  const handleGenerate = () => {
    if (!apiKeyConfigured) return
    if (!prompt.trim() && images.length === 0) return
    onGenerate(prompt, images, textModeCount)
  }

  return (
    <div style={styles.container}>
      <div>
        <h2 style={styles.heading}>AI Prompt Generator</h2>
      </div>

      {!apiKeyConfigured && (
        <div style={styles.warningBox}>
          ⚠️ Gemini API key not configured.{' '}
          <button onClick={onOpenSettings} style={styles.linkButton}>
            Open Settings
          </button>{' '}
          to add your API key.
        </div>
      )}

      {/* Image Upload */}
      <div>
        <label style={styles.label}>Upload Images (Optional)</label>
        <button
          onClick={handleImageSelect}
          style={{
            width: '100%',
            padding: '32px 20px',
            borderRadius: '8px',
            border: '2px dashed #334155',
            backgroundColor: '#0f172a',
            color: '#94a3b8',
            cursor: 'pointer',
            transition: 'all 0.2s',
            display: 'flex',
            flexDirection: 'column' as const,
            alignItems: 'center',
            gap: '8px',
            marginBottom: images.length > 0 ? '12px' : '0'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#8b5cf6'
            e.currentTarget.style.backgroundColor = '#1e293b'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#334155'
            e.currentTarget.style.backgroundColor = '#0f172a'
          }}
        >
          <Image02Icon size={28} />
          <span style={{ fontSize: '14px' }}>Click to upload images</span>
          <span style={{ fontSize: '12px', color: '#64748b' }}>
            Multiple images supported
          </span>
        </button>

        {/* Image Grid */}
        {images.length > 0 && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '8px'
            }}
          >
            {images.map((image) => (
              <div
                key={image.id}
                style={{
                  position: 'relative' as const,
                  aspectRatio: '1',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  border: '1px solid #334155',
                  backgroundColor: '#0f172a'
                }}
              >
                <img
                  src={image.preview}
                  alt="Preview"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
                <button
                  onClick={() => handleRemoveImage(image.id)}
                  style={{
                    position: 'absolute' as const,
                    top: '4px',
                    right: '4px',
                    padding: '4px',
                    borderRadius: '4px',
                    backgroundColor: 'rgba(0, 0, 0, 0.7)',
                    border: 'none',
                    color: 'white',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(127, 29, 29, 0.9)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.7)'
                  }}
                >
                  <Cancel01Icon size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Prompts Per Image - Only show when images are uploaded */}
      {images.length > 0 && (
        <div>
          <label style={styles.label}>Prompts Per Image</label>
          <input
            type="number"
            value={promptsPerImage}
            onChange={(e) => handlePromptsPerImageChange(Number(e.target.value))}
            min="1"
            max="100"
            style={styles.input}
          />
        </div>
      )}

      {/* Prompt Input */}
      <div>
        <label style={styles.label}>
          {images.length > 0 ? 'Additional Instructions (Optional)' : 'Your Idea / Topic'}
        </label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={
            images.length > 0
              ? 'e.g., Focus on colors, style variations...'
              : 'e.g., Generate creative prompts about futuristic cities...'
          }
          style={styles.textarea}
        />
      </div>

      {/* Count Input - Only show in text mode */}
      {images.length === 0 && (
        <div>
          <label style={styles.label}>Number of Prompts (Max 500)</label>
          <input
            type="number"
            value={textModeCount}
            onChange={(e) => setTextModeCount(Math.min(500, Math.max(1, Number(e.target.value))))}
            min="1"
            max="500"
            style={styles.input}
          />
        </div>
      )}

      {/* Generate Button */}
      <button
        onClick={handleGenerate}
        disabled={isGenerating || (!prompt.trim() && images.length === 0) || !apiKeyConfigured}
        style={{
          ...styles.primaryButton,
          opacity: isGenerating || (!prompt.trim() && images.length === 0) || !apiKeyConfigured ? 0.5 : 1,
          cursor: isGenerating || (!prompt.trim() && images.length === 0) || !apiKeyConfigured ? 'not-allowed' : 'pointer'
        }}
        onMouseEnter={(e) => {
          if (!isGenerating && (prompt.trim() || images.length > 0) && apiKeyConfigured) {
            e.currentTarget.style.background = 'linear-gradient(to right, #7c3aed, #6d28d9)'
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'linear-gradient(to right, #8b5cf6, #7c3aed)'
        }}
      >
        <AiNetworkIcon size={20} />
        {isGenerating ? 'Generating...' : 'Generate Prompts'}
      </button>

      {images.length > 0 && !isGenerating && (
        <div style={{ fontSize: '12px', color: '#8b5cf6', textAlign: 'center' as const }}>
          Total: {images.reduce((sum, img) => sum + img.count, 0)} prompts from {images.length} image
          {images.length > 1 ? 's' : ''}
        </div>
      )}

      {/* Progress Bar */}
      {isGenerating && images.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '8px' }}>
          <div
            style={{
              height: '8px',
              borderRadius: '9999px',
              backgroundColor: '#1e293b',
              overflow: 'hidden'
            }}
          >
            <div
              style={{
                height: '100%',
                background: 'linear-gradient(to right, #8b5cf6, #7c3aed)',
                width: `${progress}%`,
                transition: 'width 0.3s'
              }}
            />
          </div>
          <p style={{ textAlign: 'center' as const, fontSize: '12px', color: '#8b5cf6' }}>
            Processing image {Math.ceil((progress / 100) * images.length)} of {images.length}...
          </p>
        </div>
      )}

      {/* Info */}
      <div style={{ fontSize: '12px', color: '#64748b', lineHeight: '1.5' }}>
        <p>💡 Generate prompts from text ideas or upload an image.</p>
        <p style={{ marginTop: '8px' }}>
          🖼️ Image mode: AI will analyze your image and create similar prompts.
        </p>
        <p style={{ marginTop: '8px' }}>
          Generated prompts will appear in the titles list and can be styled or exported.
        </p>
      </div>
    </div>
  )
}
