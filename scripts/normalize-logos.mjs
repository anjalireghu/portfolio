import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const sourceDir = path.resolve('public/logos')
const outputDir = path.join(sourceDir, 'normalized')
const canvas = { width: 180, height: 56 }

const logos = [
  { input: 'client-1.png', output: 'solar.png', maxWidth: 132, maxHeight: 30 },
  { input: 'client-2.webp', output: 'carsome.png', maxWidth: 132, maxHeight: 30 },
  { input: 'client-3.png', output: 'dpdc.png', maxWidth: 128, maxHeight: 30 },
  { input: 'client-4.png', output: 'vedanta.png', maxWidth: 150, maxHeight: 26 },
  {
    input: 'client-5.png',
    output: 'glowfit.png',
    maxWidth: 132,
    maxHeight: 40,
    trim: { left: 24, top: 146, width: 454, height: 224 },
  },
  {
    input: 'client-6.jpg',
    output: 'sp.png',
    maxWidth: 118,
    maxHeight: 56,
    trim: { left: 148, top: 88, width: 190, height: 168 },
  },
]

function isLogoPixel(r, g, b, alpha) {
  const transparent = alpha < 12
  const nearWhite = r > 245 && g > 245 && b > 245

  return !transparent && !nearWhite
}

async function getTrimBox(filePath) {
  const image = sharp(filePath).ensureAlpha()
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true })
  const channels = info.channels
  let minX = info.width
  let minY = info.height
  let maxX = -1
  let maxY = -1

  for (let y = 0; y < info.height; y += 1) {
    for (let x = 0; x < info.width; x += 1) {
      const offset = (y * info.width + x) * channels
      const r = data[offset]
      const g = data[offset + 1]
      const b = data[offset + 2]
      const alpha = data[offset + 3]

      if (isLogoPixel(r, g, b, alpha)) {
        minX = Math.min(minX, x)
        minY = Math.min(minY, y)
        maxX = Math.max(maxX, x)
        maxY = Math.max(maxY, y)
      }
    }
  }

  if (maxX < minX || maxY < minY) {
    return { left: 0, top: 0, width: info.width, height: info.height }
  }

  return {
    left: minX,
    top: minY,
    width: maxX - minX + 1,
    height: maxY - minY + 1,
  }
}

async function makeNearWhiteTransparent(image) {
  const { data, info } = await image.ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const channels = info.channels

  for (let index = 0; index < data.length; index += channels) {
    const r = data[index]
    const g = data[index + 1]
    const b = data[index + 2]

    if (r > 245 && g > 245 && b > 245) {
      data[index + 3] = 0
    }
  }

  return sharp(data, {
    raw: {
      width: info.width,
      height: info.height,
      channels,
    },
  })
}

await fs.mkdir(outputDir, { recursive: true })

for (const logo of logos) {
  const inputPath = path.join(sourceDir, logo.input)
  const outputPath = path.join(outputDir, logo.output)
  const trimBox = logo.trim || (await getTrimBox(inputPath))
  const metadata = await sharp(inputPath).metadata()
  const trimmedLogo = await makeNearWhiteTransparent(sharp(inputPath).extract(trimBox))

  await trimmedLogo
    .resize({
      width: logo.maxWidth,
      height: logo.maxHeight,
      fit: 'inside',
      withoutEnlargement: false,
    })
    .extend({
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      background: { r: 255, g: 255, b: 255, alpha: 0 },
    })
    .resize({
      width: canvas.width,
      height: canvas.height,
      fit: 'contain',
      background: { r: 255, g: 255, b: 255, alpha: 0 },
    })
    .png()
    .toFile(outputPath)

  console.log(
    `${logo.input}: ${metadata.width}x${metadata.height} -> trim ${trimBox.width}x${trimBox.height} at ${trimBox.left},${trimBox.top} -> ${logo.output}`,
  )
}
