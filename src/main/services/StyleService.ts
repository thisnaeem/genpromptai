export interface StyleOption {
  name: string
  displayName: string
  prompt: string
}

export interface StyleCategory {
  name: string
  styles: StyleOption[]
}

export class StyleService {
  private stylePrompts: Record<string, string> = {
    '(1)Photography':
      'Cinematic photography, movie mood, cinematic light, compelling composition, storytelling elements, conveys emotion, mood, and narrative depth, creating visually striking images that feel like still frames from a film, --no bad anatomy, comics, cropped, cross-eyed, worst quality, low quality, painting, 3D render, drawing, crayon, sketch, graphite, impressionist, cartoon, anime, noisy, blurry, soft, deformed, ugly, lowres, low details, JPEG artifacts, airbrushed, semi-realistic, CGI, render, Blender, digital art, manga, amateur, mutilated and distorted',
    'Photography 2': 'Professional photography, high resolution, studio lighting, sharp focus',
    'Photography 3': 'Portrait photography, shallow depth of field, bokeh background',
    'Photography 4': 'Landscape photography, wide angle, dramatic sky',
    'Photography 5': 'Macro photography, extreme close-up, fine details',
    'Photography 6': 'Street photography, candid moments, urban setting',
    'Photography 7': 'Wildlife photography, natural habitat, telephoto lens',
    'Photography 8': 'Fashion photography, editorial style, high fashion',
    'Photography 9': 'Food photography, appetizing, professional styling',
    'Photography 10': 'Architectural photography, geometric, symmetrical',
    'Photography 11': 'Night photography, long exposure, light trails',
    'Photography 12': 'Underwater photography, marine life, clear water',
    'Photography 13': 'Aerial photography, drone shot, birds eye view',
    'Photography 14': 'Sports photography, action shot, frozen motion',
    'Photography 15': 'Documentary photography, photojournalism, storytelling',
    'Photography 16': 'Fine art photography, artistic vision, conceptual',
    'Photography 17': 'Product photography, commercial, clean background',
    'Photography 18': 'Wedding photography, romantic, emotional moments',
    'Photography 19': 'Black and white photography, monochrome, high contrast',
    'Photography 20': 'HDR photography, high dynamic range, vivid colors',
    '(1)Oil Painting':
      'oil painting art style, rich colors, lush textures, expressive brushwork, blendable layers, dynamic compositions, professional-grade finish, versatile medium, timeless elegance, immersive depth, vibrant hues, intricate detailing, adds depth and dimension, --no signature, watermark, photo, photorealistic, realism, ugly, off-center, deformed, 35mm film, dslr, cropped, frame, worst quality, low quality, lowres, JPEG artifacts',
    'Painting 2': 'watercolor painting, soft blends, transparent layers, delicate',
    'Painting 3': 'acrylic painting, bold colors, modern art, expressive brushwork',
    'Painting 4': 'ink painting, calligraphic strokes, minimalistic, Asian influence',
    'Painting 5': 'mixed media, collage elements, textured surface, contemporary',
    'Painting 6': 'impressionist painting, visible brushstrokes, light effects',
    'Painting 7': 'surreal painting, dreamlike, imaginative, unexpected combinations',
    'Painting 8': 'hyperrealistic painting, photographic detail, trompe l\'oeil',
    'Painting 9': 'abstract expressionism, emotional intensity, dynamic composition',
    'Painting 10': 'pop art painting, bold outlines, vibrant colors, comic style',
    'Digital Art 1': '3D rendering, realistic lighting, detailed modeling, CGI',
    'Digital Art 2': 'digital painting, painterly style, custom brushes, artistic',
    'Digital Art 3': 'concept art, character design, fantasy elements, imaginative',
    'Digital Art 4': 'vector art, clean lines, flat colors, modern illustration',
    'Digital Art 5': 'pixel art, retro gaming style, low resolution, nostalgic',
    'Digital Art 6': 'glitch art, digital distortion, corrupted aesthetics',
    'Digital Art 7': 'cyberpunk art, neon lights, futuristic cityscapes',
    'Digital Art 8': 'steampunk art, mechanical elements, Victorian influence',
    'Digital Art 9': 'low poly art, geometric shapes, minimalist 3D',
    'Digital Art 10': 'fractal art, mathematical patterns, infinite detail',
    'Abstract 1':
      'black & white, Pencil drawing art style, delicate shading, precise lines, professional-grade execution, captures the subtlety and texture of graphite --no signature, watermark, photo, photorealistic, realism, ugly, off-center, deformed, 35mm film, dslr, cropped, frame, worst quality, low quality, lowres and JPEG artifacts',
    'Abstract 2': 'fluid art, pouring technique, colorful cells, organic forms',
    'Abstract 3': 'minimalist art, negative space, simple forms, monochromatic',
    'Abstract 4': 'textured abstract, thick paint, tactile surface, expressive',
    'Abstract 5': 'line art, continuous line, single stroke, elegant simplicity',
    'Abstract 6': 'gradient art, smooth color transitions, atmospheric',
    'Abstract 7': 'splatter art, energetic, chaotic, Jackson Pollock style',
    'Abstract 8': 'optical art, visual illusions, moiré patterns, kinetic',
    'Abstract 9': 'monochrome abstract, black and white, high contrast',
    'Abstract 10': 'color field painting, large areas of solid color, meditative',
    'Nature 1': 'landscape, majestic mountains, golden hour, panoramic view',
    'Nature 2': 'seascape, ocean waves, coastal scenery, marine life',
    'Nature 3': 'forest, dense vegetation, sunlight filtering through trees',
    'Nature 4': 'desert, arid landscape, sand dunes, dramatic lighting',
    'Nature 5': 'arctic, icy terrain, polar bears, northern lights',
    'Nature 6': 'underwater, coral reef, tropical fish, clear blue water',
    'Nature 7': 'wildflowers, meadow, spring colors, soft focus',
    'Nature 8': 'autumn forest, fall colors, golden leaves, misty morning',
    'Nature 9': 'winter wonderland, snow-covered trees, frozen lake',
    'Nature 10': 'volcano, lava flow, dramatic eruption, fiery colors',
    '3D 1':
      '3D icon design, isolated on solid background, creative icon design, minimalist, depth and dimensionality, dynamic lighting, captivating visuals, high-quality rendering techniques, volumetric, 4k, --no painting, low-quality rendering, photo, photorealistic, realism, ugly, worst quality, low quality, lowres and JPEG artifacts',
    '3D 2': 'fantasy landscape, floating islands, magical elements, vibrant colors',
    '3D 3': 'sci-fi spaceship, sleek design, advanced technology, space exploration',
    '3D 4': 'medieval castle, stone architecture, fantasy setting, dramatic lighting',
    '3D 5': 'robot character, mechanical design, intricate details, futuristic',
    '3D 6': 'dystopian city, post-apocalyptic, urban decay, atmospheric',
    '3D 7': 'nature scene, realistic trees, water reflections, serene',
    '3D 8': 'abstract shapes, geometric patterns, colorful, modern art',
    '3D 9': 'character model, detailed textures, lifelike appearance, expressive',
    '3D 10': 'vehicle design, futuristic car, sleek lines, high-speed'
  }

  private categories: Record<string, string[]> = {
    Photography: [
      '(1)Photography',
      'Photography 2',
      'Photography 3',
      'Photography 4',
      'Photography 5',
      'Photography 6',
      'Photography 7',
      'Photography 8',
      'Photography 9',
      'Photography 10',
      'Photography 11',
      'Photography 12',
      'Photography 13',
      'Photography 14',
      'Photography 15',
      'Photography 16',
      'Photography 17',
      'Photography 18',
      'Photography 19',
      'Photography 20'
    ],
    Painting: [
      '(1)Oil Painting',
      'Painting 2',
      'Painting 3',
      'Painting 4',
      'Painting 5',
      'Painting 6',
      'Painting 7',
      'Painting 8',
      'Painting 9',
      'Painting 10'
    ],
    'Digital Art': [
      'Digital Art 1',
      'Digital Art 2',
      'Digital Art 3',
      'Digital Art 4',
      'Digital Art 5',
      'Digital Art 6',
      'Digital Art 7',
      'Digital Art 8',
      'Digital Art 9',
      'Digital Art 10'
    ],
    Abstract: [
      'Abstract 1',
      'Abstract 2',
      'Abstract 3',
      'Abstract 4',
      'Abstract 5',
      'Abstract 6',
      'Abstract 7',
      'Abstract 8',
      'Abstract 9',
      'Abstract 10'
    ],
    Nature: [
      'Nature 1',
      'Nature 2',
      'Nature 3',
      'Nature 4',
      'Nature 5',
      'Nature 6',
      'Nature 7',
      'Nature 8',
      'Nature 9',
      'Nature 10'
    ],
    '3D': ['3D 1', '3D 2', '3D 3', '3D 4', '3D 5', '3D 6', '3D 7', '3D 8', '3D 9', '3D 10']
  }

  getCategories(): string[] {
    return Object.keys(this.categories)
  }

  getStylesByCategory(category: string): string[] {
    return this.categories[category] || []
  }

  getStylePrompt(styleName: string): string {
    return this.stylePrompts[styleName] || styleName
  }

  applyStyle(
    title: string,
    styleName: string,
    options: { midjourney?: boolean; aspectRatio?: string } = {}
  ): string {
    const prompt = this.getStylePrompt(styleName)
    let styledTitle = `${title}, ${prompt}`

    if (options.midjourney) {
      const ratio = options.aspectRatio || '--ar 16:9'
      styledTitle = `/imagine prompt: ${styledTitle} ${ratio}`
    }

    return styledTitle
  }

  applyStyleToTitles(
    titles: string[],
    styleName: string,
    options: { midjourney?: boolean; aspectRatio?: string } = {}
  ): string[] {
    return titles.map((title) => this.applyStyle(title, styleName, options))
  }
}
