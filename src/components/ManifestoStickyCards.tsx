import React, { useMemo } from 'react'
import { OPERATING_MANIFESTO } from '../data/content'
import { Reveal, SectionEyebrow } from './MotionPrimitives'
import FlexCarousel, { type FlexCarouselItem } from './FlexCarousel'

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ')
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    const test = line ? `${line} ${word}` : word
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line)
      line = word
    } else {
      line = test
    }
  }
  if (line) lines.push(line)
  return lines
}

function buildManifestoCardImage(
  item: (typeof OPERATING_MANIFESTO)[number],
  idx: number
): string {
  const w = 780
  const h = 920
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  const isCyanCard = idx === 1
  const bg = isCyanCard ? '#00dffc' : '#0f172a'
  const fg = isCyanCard ? '#0f172a' : '#ffffff'
  const subFg = isCyanCard ? 'rgba(15, 23, 42, 0.82)' : 'rgba(255, 255, 255, 0.72)'
  const accent = isCyanCard ? '#0f172a' : '#00dffc'
  const border = isCyanCard ? 'rgba(15, 23, 42, 0.25)' : 'rgba(0, 223, 252, 0.4)'

  // Background
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  // Subtle ambient radial glow
  const grad = ctx.createRadialGradient(w * 0.5, h * 0.34, 20, w * 0.5, h * 0.34, 340)
  if (isCyanCard) {
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.35)')
    grad.addColorStop(1, 'rgba(0, 223, 252, 0)')
  } else {
    grad.addColorStop(0, 'rgba(0, 223, 252, 0.18)')
    grad.addColorStop(1, 'rgba(15, 23, 42, 0)')
  }
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, w, h)

  // Outer crisp border
  ctx.strokeStyle = border
  ctx.lineWidth = 4
  ctx.strokeRect(2, 2, w - 4, h - 4)

  // Top-left notched badge
  ctx.strokeStyle = border
  ctx.lineWidth = 2
  ctx.strokeRect(0, 0, 140, 82)
  ctx.fillStyle = accent
  ctx.font = '600 26px "Spline Sans Mono", monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(`/${item.num}`, 70, 42)

  // Top-right 2x2 pixel grid
  const gx = w - 88
  const gy = 34
  const cell = 18
  const gap = 5
  const cells = [
    [0, 0, accent],
    [1, 0, isCyanCard ? '#028aa5' : '#028aa5'],
    [0, 1, isCyanCard ? 'rgba(15,23,42,0.25)' : 'rgba(255,255,255,0.22)'],
    [1, 1, accent],
  ] as const
  for (const [cx, cy, color] of cells) {
    ctx.fillStyle = color
    ctx.fillRect(gx + cx * (cell + gap), gy + cy * (cell + gap), cell, cell)
  }

  // Center Graphic Illustration per card
  const centerX = w / 2
  const centerY = 335
  ctx.save()
  if (idx === 0) {
    // 01: Concentric Radar Rings + Signal Core
    for (let r = 135; r >= 45; r -= 30) {
      ctx.beginPath()
      ctx.arc(centerX, centerY, r, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(0, 223, 252, ${0.18 + (135 - r) * 0.004})`
      ctx.lineWidth = 2.5
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.arc(centerX, centerY, 20, 0, Math.PI * 2)
    ctx.fillStyle = '#00dffc'
    ctx.fill()
    // Orbiting nodes
    const pts = [
      [centerX - 88, centerY - 56],
      [centerX + 94, centerY - 36],
      [centerX + 42, centerY + 95],
    ]
    for (const [px, py] of pts) {
      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.lineTo(px, py)
      ctx.strokeStyle = 'rgba(0, 223, 252, 0.4)'
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(px, py, 9, 0, Math.PI * 2)
      ctx.fillStyle = '#ffffff'
      ctx.fill()
    }
  } else if (idx === 1) {
    // 02: Stacked Intelligence Layers
    const layers = [-52, 0, 52]
    layers.forEach((dy, lIdx) => {
      const y = centerY + dy
      ctx.beginPath()
      ctx.moveTo(centerX, y - 34)
      ctx.lineTo(centerX + 115, y)
      ctx.lineTo(centerX, y + 34)
      ctx.lineTo(centerX - 115, y)
      ctx.closePath()
      ctx.fillStyle = lIdx === 0 ? '#0f172a' : lIdx === 1 ? '#028aa5' : 'rgba(15, 23, 42, 0.72)'
      ctx.fill()
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = 2
      ctx.stroke()
    })
  } else {
    // 03: Ascending Growth Bars + Trend Arrow
    const bars = [
      { x: centerX - 115, h: 60 },
      { x: centerX - 45, h: 95 },
      { x: centerX + 25, h: 135 },
      { x: centerX + 95, h: 175 },
    ]
    const baseLine = centerY + 95
    bars.forEach((b, bIdx) => {
      ctx.fillStyle = bIdx === 3 ? '#00dffc' : 'rgba(0, 223, 252, 0.55)'
      ctx.fillRect(b.x - 22, baseLine - b.h, 44, b.h)
    })
    ctx.beginPath()
    ctx.moveTo(centerX - 125, centerY + 10)
    ctx.lineTo(centerX - 35, centerY - 25)
    ctx.lineTo(centerX + 35, centerY - 12)
    ctx.lineTo(centerX + 115, centerY - 105)
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 5
    ctx.stroke()
  }
  ctx.restore()

  // Title
  ctx.fillStyle = fg
  ctx.font = '700 44px "Nexa", "Helvetica Neue", sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  const titleLines = wrapLines(ctx, item.title, w - 120)
  let ty = 540
  for (const line of titleLines) {
    ctx.fillText(line, centerX, ty)
    ty += 52
  }

  // Description
  ctx.fillStyle = subFg
  ctx.font = '400 25px "Helvetica Neue", Arial, sans-serif'
  const descLines = wrapLines(ctx, item.desc, w - 130)
  let dy = ty + 14
  for (const line of descLines) {
    ctx.fillText(line, centerX, dy)
    dy += 34
  }

  // Bottom divider & bracket tag
  ctx.strokeStyle = isCyanCard ? 'rgba(15, 23, 42, 0.16)' : 'rgba(255, 255, 255, 0.14)'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(64, h - 105)
  ctx.lineTo(w - 64, h - 105)
  ctx.stroke()

  ctx.fillStyle = accent
  ctx.font = '600 20px "Spline Sans Mono", monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(`[  ${item.tag}  ]`, centerX, h - 55)

  return canvas.toDataURL('image/png')
}

export const ManifestoStickyCards: React.FC = () => {
  const carouselItems = useMemo<FlexCarouselItem[]>(() => {
    const built = OPERATING_MANIFESTO.map((item, idx) => ({
      src: buildManifestoCardImage(item, idx),
      alt: item.title,
      title: `/${item.num} — ${item.title}`,
      subtitle: item.tag,
    }))
    // Duplicate sequence so the infinite WebGL liquid carousel always fills both edges
    return [...built, ...built]
  }, [])

  return (
    <section className="relative border-b border-[#0f172a]/12 bg-white">
      <div className="w-full px-6 pt-20 pb-8 sm:px-12 lg:px-16">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionEyebrow index="1" label="OPERATING MANIFESTO" />
              <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-5xl">
                Technology should live inside your operations.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <Reveal delay={0.1}>
              <p className="text-sm leading-relaxed text-[#0f172a]/65">
                Not beside the business as another tool, but within the
                decisions, handoffs, and controls that make the work move.
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Liquid-Glass WebGL FlexCarousel */}
      <div className="relative h-[560px] w-full pb-8">
        <FlexCarousel
          items={carouselItems}
          preset="liquid"
          intro="rise"
          cardHeight={0.62}
          gap={16}
          squeeze={0.2}
          focusOnClick
          captions
          fit="natural"
          radius={18}
          lensWidth={0.74}
          lensHeight={1.18}
          tilt={62}
          roundness={1}
          bend={0.34}
          reach={0.38}
          curl="twist"
          dispersion={0.45}
          liquid={0}
          followCursor={false}
          autoplay={false}
          interval={4}
          captureWheel
        />
      </div>
    </section>
  )
}
