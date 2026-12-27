import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Building2,
  ChevronDown,
  Cpu,
  Home,
  Layers,
  Menu,
  X,
} from 'lucide-react'
import { NAV_MENUS } from '../data/content'

const MENU_ICONS: Record<string, React.FC<{ className?: string }>> = {
  Solutions: Layers,
  Products: Cpu,
  Company: Building2,
}

export const Header: React.FC = () => {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [hoveredNav, setHoveredNav] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isOverDarkHero = location.pathname === '/' && !scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const leftMenus = NAV_MENUS.slice(0, 1) // Solutions
  const rightMenus = NAV_MENUS.slice(1) // Products, Company

  const renderMenuButton = (menu: (typeof NAV_MENUS)[number]) => {
    const isOpen = openMenu === menu.label
    const isHovered = hoveredNav === menu.label
    const hasActiveChild = menu.items.some(
      (item) => location.pathname === item.href
    )
    const isHighlighted = isHovered || isOpen || hasActiveChild
    const Icon = MENU_ICONS[menu.label] ?? Layers

    return (
      <div
        key={menu.label}
        className="relative"
        onMouseEnter={() => {
          setOpenMenu(menu.label)
          setHoveredNav(menu.label)
        }}
      >
        <button
          type="button"
          onClick={() => setOpenMenu(isOpen ? null : menu.label)}
          className={`relative z-10 flex flex-col items-center justify-center rounded-full px-6 py-2 transition-colors ${
            isHighlighted
              ? 'text-[#00dffc]'
              : 'text-white/80 hover:text-white'
          }`}
        >
          <span className="flex items-center gap-1.5">
            <Icon className="h-[18px] w-[18px]" />
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                isOpen ? 'rotate-180 text-[#00dffc]' : 'opacity-65'
              }`}
            />
          </span>
          <span className="mt-1 text-[13px] font-semibold tracking-wide">
            {menu.label}
          </span>

          {isHighlighted && (
            <motion.span
              layoutId="futuristic-nav-bar"
              transition={{ type: 'spring', stiffness: 440, damping: 32 }}
              className="mt-1 h-[3px] w-9 rounded-full bg-[#00dffc] shadow-[0_0_12px_#00dffc]"
            />
          )}
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.97 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4"
            >
              <div className="w-80 rounded-2xl border border-[#00dffc]/30 bg-[#0f172a]/95 p-2 shadow-2xl shadow-black/45 backdrop-blur-xl">
                <div className="grid gap-1">
                  {menu.items.map((item) => {
                    const active = location.pathname === item.href
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        onClick={() => setOpenMenu(null)}
                        className={`group rounded-xl px-3.5 py-2.5 transition ${
                          active
                            ? 'bg-[#00dffc]/15'
                            : 'hover:bg-white/[0.06]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-sm font-semibold text-white group-hover:text-[#00dffc]">
                          <span>{item.title}</span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#00dffc] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                        </div>
                        <p className="mt-0.5 text-xs text-white/60 line-clamp-2">
                          {item.desc}
                        </p>
                      </Link>
                    )
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  return (
    <header
      className="pointer-events-none fixed top-0 left-0 right-0 z-50 w-full px-4 pt-4 sm:px-8 lg:px-12"
      onMouseLeave={() => {
        setOpenMenu(null)
        setHoveredNav(null)
      }}
    >
      {/* Desktop Futuristic Centered-Logo Notch Dock (#2 Style — Large & Polished) */}
      <div className="hidden justify-center lg:flex">
        <nav
          aria-label="Primary Navigation"
          className="pointer-events-auto relative flex h-[78px] min-w-[700px] xl:min-w-[780px] items-center justify-between px-10"
        >
          {/* Sculpted Futuristic Dark Navy Pill SVG with Deep Semicircular Notch Gap */}
          <svg
            viewBox="0 0 760 88"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_16px_40px_rgba(0,223,252,0.24)]"
          >
            <defs>
              <linearGradient id="futuristic-pill-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(15, 23, 42, 0.92)" />
                <stop offset="50%" stopColor="rgba(11, 17, 32, 0.96)" />
                <stop offset="100%" stopColor="rgba(2, 138, 165, 0.40)" />
              </linearGradient>
              <linearGradient id="futuristic-pill-rim" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#028aa5" stopOpacity="0.65" />
                <stop offset="50%" stopColor="#00dffc" stopOpacity="0.98" />
                <stop offset="100%" stopColor="#028aa5" stopOpacity="0.65" />
              </linearGradient>
            </defs>
            <path
              d="M 44 8
                 L 314 8
                 C 326 8, 332 14, 336 26
                 C 343 49, 358 63, 380 63
                 C 402 63, 417 49, 424 26
                 C 428 14, 434 8, 446 8
                 L 716 8
                 C 738 8, 752 22, 752 44
                 C 752 66, 738 80, 716 80
                 L 44 80
                 C 22 80, 8 66, 8 44
                 C 8 22, 22 8, 44 8 Z"
              fill="url(#futuristic-pill-bg)"
              stroke="url(#futuristic-pill-rim)"
              strokeWidth="1.6"
            />
          </svg>

          {/* Left Nav Items (Home + Solutions) */}
          <div className="relative z-10 flex flex-1 items-center justify-evenly pr-16">
            <Link
              to="/"
              onMouseEnter={() => {
                setOpenMenu(null)
                setHoveredNav('Home')
              }}
              className={`relative flex flex-col items-center justify-center rounded-full px-6 py-2 transition-colors ${
                location.pathname === '/' || hoveredNav === 'Home'
                  ? 'text-[#00dffc]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              <Home className="h-[18px] w-[18px]" />
              <span className="mt-1 text-[13px] font-semibold tracking-wide">
                Home
              </span>
              {(location.pathname === '/' && !openMenu && !hoveredNav) ||
              hoveredNav === 'Home' ? (
                <motion.span
                  layoutId="futuristic-nav-bar"
                  transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                  className="mt-1 h-[3px] w-9 rounded-full bg-[#00dffc] shadow-[0_0_12px_#00dffc]"
                />
              ) : null}
            </Link>

            {leftMenus.map(renderMenuButton)}
          </div>

          {/* Center Floating Real Vidyutek Logo with Clear Space Below */}
          <Link
            to="/"
            aria-label="Vidyutek Home"
            className="group relative z-20 -mt-12 flex h-[62px] w-[62px] shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#00dffc]/85 bg-[#0b1120] p-1 shadow-[0_0_32px_rgba(0,223,252,0.5)] transition-transform duration-300 hover:scale-105"
          >
            <img
              src="/logo.jpg"
              alt="Vidyutek Solutions"
              className="h-full w-full rounded-full object-cover"
            />
          </Link>

          {/* Right Nav Items (Products + Company) */}
          <div className="relative z-10 flex flex-1 items-center justify-evenly pl-16">
            {rightMenus.map(renderMenuButton)}
          </div>
        </nav>
      </div>

      {/* Mobile Compact Header Bar */}
      <div className="mx-auto flex w-full items-center justify-between lg:hidden">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className={`pointer-events-auto flex h-12 items-center gap-2.5 rounded-full border px-3.5 backdrop-blur-xl transition ${
            isOverDarkHero
              ? 'border-[#00dffc]/35 bg-[#0f172a]/90 shadow-[0_8px_24px_rgba(0,223,252,0.18)]'
              : 'border-[#0f172a]/12 bg-white/90 shadow-md'
          }`}
        >
          <img
            src="/logo.jpg"
            alt="Vidyutek Solutions"
            className="h-8 w-8 rounded-full object-cover border border-[#00dffc]/40"
          />
          <span
            className={`text-base font-bold tracking-tight ${
              isOverDarkHero ? 'text-white' : 'text-[#0f172a]'
            }`}
          >
            Vidyutek
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-xl transition ${
            isOverDarkHero
              ? 'border-[#00dffc]/35 bg-[#0f172a]/90 text-white'
              : 'border-[#0f172a]/12 bg-white/90 text-[#0f172a]'
          }`}
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto mt-2 overflow-hidden rounded-2xl border border-[#00dffc]/25 bg-[#0f172a]/95 text-white shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <div className="max-h-[75vh] overflow-y-auto px-4 py-4 space-y-4">
              {NAV_MENUS.map((menu) => (
                <div key={menu.label} className="space-y-1.5">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#00dffc]">
                    {menu.label}
                  </div>
                  <div className="grid gap-1 pl-1">
                    {menu.items.map((item) => (
                      <Link
                        key={item.href}
                        to={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="rounded-lg px-2.5 py-1.5 text-sm font-medium text-white/85 hover:bg-white/10"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
