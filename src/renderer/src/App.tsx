import { useState, useEffect } from 'react'
import TitleBar from './components/TitleBar'
import Sidebar from './components/Sidebar'
import SearchPanel from './components/SearchPanel'
import StylePanel from './components/StylePanel'
import AIPanel from './components/AIPanel'
import SettingsPanel from './components/SettingsPanel'
import TitleViewer from './components/TitleViewer'

interface Title {
  id: string
  original: string
  styled: string
  timestamp: Date
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column' as const,
    height: '100vh',
    backgroundColor: '#020617'
  },
  mainContent: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden'
  },
  panelArea: {
    width: '320px',
    flexShrink: 0,
    borderRight: '1px solid #1e293b',
    backgroundColor: '#0f172a'
  },
  contentArea: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: '#020617'
  }
}

function App() {
  const [titles, setTitles] = useState<Title[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [activeTab, setActiveTab] = useState<'search' | 'style' | 'ai' | 'settings'>('search')
  const [geminiApiKey, setGeminiApiKey] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  // Load API key from localStorage on mount
  useEffect(() => {
    const savedApiKey = localStorage.getItem('geminiApiKey')
    if (savedApiKey) {
      setGeminiApiKey(savedApiKey)
    }
  }, [])

  const handleSearch = async (data: any) => {
    setIsProcessing(true)
    setProgress(0)

    try {
      const result = await window.api.scrapeTitles(data)

      if (result.success && result.titles) {
        const newTitles = result.titles.map((title: string, index: number) => ({
          id: `${Date.now()}-${index}`,
          original: title,
          styled: title,
          timestamp: new Date()
        }))

        setTitles((prev) => [...prev, ...newTitles])
        setProgress(100)
      } else if (result.error) {
        console.error('Scraping failed:', result.error)
      }
    } catch (error) {
      console.error('Scraping error:', error)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleStyleApply = async (styleConfig: any) => {
    if (titles.length === 0) {
      console.warn('No titles to apply style to')
      return
    }

    try {
      const originalTitles = titles.map((t) => t.original)

      const result = await window.api.applyStyle({
        titles: originalTitles,
        styleName: styleConfig.style,
        options: {
          midjourney: styleConfig.midjourney,
          aspectRatio: styleConfig.aspectRatio
        }
      })

      if (result.success && result.styledTitles && result.styledTitles.length > 0) {
        const updatedTitles = titles.map((title, index) => ({
          ...title,
          styled: result.styledTitles![index] || title.original
        }))

        setTitles(updatedTitles)
        console.log('Style applied successfully:', styleConfig.style)
      } else if (result.error) {
        console.error('Style application failed:', result.error)
      }
    } catch (error) {
      console.error('Error applying style:', error)
    }
  }

  const handleStyleReset = () => {
    if (titles.length === 0) {
      console.warn('No titles to reset')
      return
    }

    const resetTitles = titles.map((title) => ({
      ...title,
      styled: title.original
    }))

    setTitles(resetTitles)
    console.log('Styles reset to original titles')
  }

  const handleSaveApiKey = (apiKey: string) => {
    setGeminiApiKey(apiKey)
    localStorage.setItem('geminiApiKey', apiKey)
  }

  const handleAIGenerate = async (
    prompt: string,
    images: Array<{ id: string; base64: string; preview: string; count: number }>,
    textCount: number
  ) => {
    if (!geminiApiKey) {
      console.error('No API key configured')
      return
    }

    setIsGenerating(true)
    setProgress(0)

    try {
      if (images.length > 0) {
        // Process each image and add prompts as they come
        for (let i = 0; i < images.length; i++) {
          const image = images[i]
          
          const result = await window.api.generatePrompts({
            apiKey: geminiApiKey,
            prompt,
            count: image.count,
            imageBase64: image.base64
          })

          if (result.success && result.prompts) {
            // Add prompts immediately as they're generated
            const newTitles = result.prompts.map((promptText, index) => ({
              id: `ai-${Date.now()}-${index}-${Math.random()}`,
              original: promptText,
              styled: promptText,
              timestamp: new Date()
            }))

            setTitles((prev) => [...prev, ...newTitles])
            
            // Update progress
            const progressPercent = Math.round(((i + 1) / images.length) * 100)
            setProgress(progressPercent)
          } else {
            console.error('Failed to generate prompts for image:', result.error)
          }
        }
      } else {
        // Text mode - use the count from AIPanel
        const result = await window.api.generatePrompts({
          apiKey: geminiApiKey,
          prompt,
          count: textCount
        })

        if (result.success && result.prompts) {
          const newTitles = result.prompts.map((promptText, index) => ({
            id: `ai-${Date.now()}-${index}`,
            original: promptText,
            styled: promptText,
            timestamp: new Date()
          }))

          setTitles((prev) => [...prev, ...newTitles])
          setProgress(100)
        } else {
          alert('Failed to generate prompts. Please check your API key and try again.')
        }
      }
    } catch (error) {
      console.error('Error generating prompts:', error)
      alert('Failed to generate prompts. Please check your API key and try again.')
    } finally {
      setIsGenerating(false)
      setProgress(0)
    }
  }

  return (
    <div style={styles.container}>
      {/* Custom Title Bar */}
      <TitleBar />

      {/* Main Content */}
      <div style={styles.mainContent}>
        {/* Navigation Sidebar */}
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Panel Area */}
        <aside style={styles.panelArea}>
          {activeTab === 'search' ? (
            <SearchPanel onSearch={handleSearch} isProcessing={isProcessing} progress={progress} />
          ) : activeTab === 'style' ? (
            <StylePanel onStyleApply={handleStyleApply} onStyleReset={handleStyleReset} />
          ) : activeTab === 'ai' ? (
            <AIPanel
              onGenerate={handleAIGenerate}
              isGenerating={isGenerating}
              progress={progress}
              apiKeyConfigured={!!geminiApiKey}
              onOpenSettings={() => setActiveTab('settings')}
            />
          ) : (
            <SettingsPanel apiKey={geminiApiKey} onSave={handleSaveApiKey} />
          )}
        </aside>

        {/* Main Content Area */}
        <main style={styles.contentArea}>
          <TitleViewer titles={titles} onTitlesUpdate={setTitles} isGenerating={isGenerating} />
        </main>
      </div>
    </div>
  )
}

export default App
