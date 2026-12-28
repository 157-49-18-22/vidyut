import React, { useEffect, useState } from 'react'
import lottie, { type AnimationItem } from 'lottie-web'
import { OPERATING_MANIFESTO } from '../data/content'
import { Reveal, SectionEyebrow } from './MotionPrimitives'
import FlexCarousel, { type FlexCarouselItem } from './FlexCarousel'

const LOTTIE_PATHS = [
  '/robot-animation.json',
  '/bot-phone-animation.json',
  '/improve-animation.json',
] as const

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

function createBaseCardCanvas(
  item: (typeof OPERATING_MANIFESTO)[number],
  idx: number
): HTMLCanvasElement {
  const w = 780
  const h = 920
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas

  const isCyanCard = idx === 1
  const bg = isCyanCard ? '#00dffc' : '#0f172a'
  const fg = isCyanCard ? '#0f172a' : '#ffffff'
  const subFg = isCyanCard ? 'rgba(15, 23, 42, 0.84)' : 'rgba(255, 255, 255, 0.72)'
  const accent = isCyanCard ? '#0f172a' : '#00dffc'
  const border = isCyanCard ? 'rgba(15, 23, 42, 0.25)' : 'rgba(0, 223, 252, 0.4)'

  // Card Background
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  // Subtle ambient radial glow behind Lottie
  const grad = ctx.createRadialGradient(w * 0.5, h * 0.34, 20, w * 0.5, h * 0.34, 340)
  if (isCyanCard) {
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.38)')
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
    [1, 0, '#028aa5'],
    [0, 1, isCyanCard ? 'rgba(15,23,42,0.25)' : 'rgba(255,255,255,0.22)'],
    [1, 1, accent],
  ] as const
  for (const [cx, cy, color] of cells) {
    ctx.fillStyle = color
    ctx.fillRect(gx + cx * (cell + gap), gy + cy * (cell + gap), cell, cell)
  }

  // Title
  const centerX = w / 2
  ctx.fillStyle = fg
  ctx.font = '700 44px "Nexa", "Helvetica Neue", sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  const titleLines = wrapLines(ctx, item.title, w - 120)
  let ty = 545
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

  return canvas
}

export const ManifestoStickyCards: React.FC = () => {
  const [carouselItems, setCarouselItems] = useState<FlexCarouselItem[]>([])
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  )

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640)
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    const anims: AnimationItem[] = []
    const hostDivs: HTMLDivElement[] = []

    const built = OPERATING_MANIFESTO.map((item, idx) => {
      const baseCanvas = createBaseCardCanvas(item, idx)
      const compositeCanvas = document.createElement('canvas')
      compositeCanvas.width = baseCanvas.width
      compositeCanvas.height = baseCanvas.height
      const compCtx = compositeCanvas.getContext('2d')
      compCtx?.drawImage(baseCanvas, 0, 0)

      // Keep container inside viewport with opacity 0 so browser/Lottie always paints canvas frames
      const host = document.createElement('div')
      host.style.position = 'fixed'
      host.style.left = '0px'
      host.style.top = '0px'
      host.style.width = '540px'
      host.style.height = '380px'
      host.style.opacity = '0'
      host.style.zIndex = '-50'
      host.style.pointerEvents = 'none'
      document.body.appendChild(host)
      hostDivs.push(host)

      const anim = lottie.loadAnimation({
        container: host,
        renderer: 'canvas',
        loop: true,
        autoplay: true,
        path: LOTTIE_PATHS[idx] ?? LOTTIE_PATHS[0],
        rendererSettings: {
          preserveAspectRatio: 'xMidYMid meet',
          clearCanvas: true,
        },
      })
      anims.push(anim)

      const drawFrame = () => {
        if (!compCtx) return
        compCtx.drawImage(baseCanvas, 0, 0)
        const lottieCanvas = host.querySelector('canvas')
        if (lottieCanvas && lottieCanvas.width > 0 && lottieCanvas.height > 0) {
          const maxW = 560
          const maxH = 380
          const ratio = Math.min(maxW / lottieCanvas.width, maxH / lottieCanvas.height)
          const dw = lottieCanvas.width * ratio
          const dh = lottieCanvas.height * ratio
          const dx = (compositeCanvas.width - dw) / 2
          const dy = 115 + (maxH - dh) / 2
          compCtx.drawImage(lottieCanvas, dx, dy, dw, dh)
        }
      }

      anim.addEventListener('DOMLoaded', drawFrame)
      anim.addEventListener('loaded_images', drawFrame)
      anim.addEventListener('drawnFrame', drawFrame)
      anim.addEventListener('enterFrame', drawFrame)

      return {
        src: `live-lottie-${idx}`,
        canvas: compositeCanvas,
        alt: item.title,
        title: `/${item.num} — ${item.title}`,
        subtitle: item.tag,
      } satisfies FlexCarouselItem
    })

    setCarouselItems(built)

    return () => {
      anims.forEach((a) => a.destroy())
      hostDivs.forEach((d) => d.remove())
    }
  }, [])

  return (
    <section className="relative border-b border-[#0f172a]/12 bg-white">
      <div className="w-full px-5 pt-14 pb-6 sm:px-12 sm:pt-20 sm:pb-8 lg:px-16">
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

      {/* Liquid-Glass WebGL FlexCarousel with Live Lottie Animations */}
      <div className="relative h-[520px] sm:h-[610px] w-full pb-4 sm:pb-6">
        {carouselItems.length > 0 && (
          <FlexCarousel
            items={carouselItems}
            preset="liquid"
            intro="rise"
            cardHeight={isMobile ? 0.56 : 0.62}
            gap={isMobile ? 12 : 16}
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
        )}
      </div>
    </section>
  )
}
