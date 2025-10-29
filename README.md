# GenPrompt AI

AI-Powered Prompt Generator for Stock Photo Titles

## Features

### 🔍 Search & Scraping
- Extract titles from Adobe Stock by URL or search topic
- Filter by category (Images/Videos/All)
- AI content filtering (All, AI Only, Exclude AI)
- Subcategory filters (Photos, Illustrations, Vectors)
- Single or multiple page scraping
- Concurrent processing with 25 workers

### 🎨 Style System
- 6 style categories: Photography, Painting, Digital Art, Abstract, Nature, 3D
- 10-20 styles per category
- Navigate styles with back/next buttons
- Visual style preview
- Hidden style prompts for professional results

### 🤖 MidJourney Integration
- MidJourney format support
- Aspect ratio options (16:9, 4:3, 2:1, 1:1, 9:16)
- Automatic prompt formatting

### 📊 Title Management
- Dual view: Original vs Styled titles
- Search and filter titles
- Show unique titles only
- Export to Excel/CSV/TXT
- Real-time title count

## Tech Stack

- **Electron** - Desktop app framework
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Modern styling
- **Axios** - HTTP client
- **Cheerio** - Web scraping
- **Vite** - Build tool

## Installation

```bash
# Install dependencies
npm install

# Run in development
npm run dev

# Build for production
npm run build

# Build for Windows
npm run build:win

# Build for macOS
npm run build:mac

# Build for Linux
npm run build:linux
```

## Project Structure

```
src/
├── main/                    # Main process
│   ├── services/           # Business logic
│   │   ├── ScraperService.ts
│   │   ├── StyleService.ts
│   │   └── URLGeneratorService.ts
│   └── ipc/                # IPC handlers
│       └── scraperHandlers.ts
├── renderer/               # Renderer process
│   └── src/
│       ├── components/     # React components
│       │   ├── SearchPanel.tsx
│       │   ├── StylePanel.tsx
│       │   ├── TitleViewer.tsx
│       │   └── Toolbar.tsx
│       ├── assets/         # Styles
│       └── App.tsx         # Main app
└── preload/                # Preload scripts
```

## Usage

1. **Search by Topic**
   - Enter a search term (e.g., "sunset", "technology")
   - Select category and filters
   - Choose single or multiple pages
   - Click "Extract Titles"

2. **Search by URL**
   - Paste an Adobe Stock URL
   - Click "Go"

3. **Apply Styles**
   - Select a style category
   - Navigate through styles
   - Enable MidJourney format if needed
   - Click "Apply Style"

4. **Export**
   - View titles in Original or Styled tabs
   - Use search to filter
   - Enable "Unique Only" to remove duplicates
   - Export to your preferred format

## Architecture

### OOP Design
- **ScraperService**: Handles web scraping with retry logic
- **StyleService**: Manages AI art styles and prompts
- **URLGeneratorService**: Creates Adobe Stock URLs with filters

### IPC Communication
- Main process handles heavy operations (scraping)
- Renderer process handles UI
- Type-safe IPC with TypeScript

### Modern UI
- Glassmorphism design
- Purple/pink gradient theme
- Smooth animations
- Responsive layout

## License

MIT

## Author

Created with ❤️ for content creators
