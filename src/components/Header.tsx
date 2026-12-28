import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { NAV_MENUS } from '../data/content'

export const Header: React.FC = () => {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [hoveredNav, setHoveredNav] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isOverDarkHero = location.pathname === '/' && !scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className="pointer-events-none fixed top-0 left-0 right-0 z-50 w-full px-4 pt-4 sm:px-8 lg:px-14"
      onMouseLeave={() => {
        setOpenMenu(null)
        setHoveredNav(null)
      }}
    >
      {/* Minimal Modern Floating Glass Bar (Balanced Width) */}
      <div
        className={`pointer-events-auto mx-auto flex h-14 sm:h-15 w-full max-w-4xl items-center justify-between gap-3 sm:gap-6 rounded-full border px-4 sm:px-7 lg:w-[780px] xl:w-[860px] transition-all duration-300 ${
          isOverDarkHero
            ? 'border-white/15 bg-white/[0.06] backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.2)]'
            : 'border-[#0f172a]/10 bg-white/85 backdrop-blur-xl shadow-[0_8px_30px_rgba(15,23,42,0.06)]'
        }`}
      >
        {/* Mobile Left Spacer to keep Logo centered on mobile */}
        <div className="h-9 w-9 shrink-0 lg:hidden" aria-hidden="true" />

        {/* Center on mobile / Left on desktop: Real Logo + Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex shrink-0 items-center gap-2.5 rounded-full py-1 px-1 lg:pl-0 lg:pr-2 transition-opacity hover:opacity-85"
        >
          <img
            src="/logo.jpg"
            alt="Vidyutek Solutions"
            className={`h-8.5 w-8.5 rounded-full object-cover border ${
              isOverDarkHero ? 'border-white/25' : 'border-[#0f172a]/10'
            }`}
          />
          <span
            className={`text-[18px] font-bold tracking-tight transition-colors ${
              isOverDarkHero ? 'text-white' : 'text-[#0f172a]'
            }`}
            style={{ fontFamily: '"Nexa", "Helvetica Neue", sans-serif' }}
          >
            Vidyutek
          </span>
        </Link>

        {/* Right: Minimal Clean Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-2 lg:flex"
        >
          {NAV_MENUS.map((menu) => {
            const isOpen = openMenu === menu.label
            const isHovered = hoveredNav === menu.label
            const hasActiveChild = menu.items.some(
              (item) => location.pathname === item.href
            )
            const isHighlighted = isHovered || isOpen || hasActiveChild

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
                  className={`relative z-10 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-colors ${
                    isOverDarkHero
                      ? isHighlighted
                        ? 'text-white'
                        : 'text-white/75 hover:text-white'
                      : isHighlighted
                        ? 'text-[#0f172a]'
                        : 'text-[#0f172a]/65 hover:text-[#0f172a]'
                  }`}
                >
                  {(isHovered || isOpen) && (
                    <motion.span
                      layoutId="minimal-nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className={`absolute inset-0 -z-10 rounded-full ${
                        isOverDarkHero ? 'bg-white/12' : 'bg-[#0f172a]/[0.06]'
                      }`}
                    />
                  )}
                  <span>{menu.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isOpen
                        ? isOverDarkHero
                          ? 'rotate-180 text-[#00dffc]'
                          : 'rotate-180 text-[#028aa5]'
                        : 'opacity-55'
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute right-0 top-full z-50 pt-3"
                    >
                      <div className="w-80 rounded-2xl border border-[#0f172a]/10 bg-white/95 p-2 shadow-xl shadow-[#0f172a]/10 backdrop-blur-xl">
                        <div className="grid gap-0.5">
                          {menu.items.map((item) => {
                            const active = location.pathname === item.href
                            return (
                              <Link
                                key={item.href}
                                to={item.href}
                                onClick={() => setOpenMenu(null)}
                                className={`group rounded-xl px-3.5 py-2.5 transition ${
                                  active
                                    ? 'bg-[#00dffc]/12'
                                    : 'hover:bg-[#F4F7FA]'
                                }`}
                              >
                                <div className="flex items-center justify-between text-sm font-semibold text-[#0f172a] group-hover:text-[#028aa5]">
                                  <span>{item.title}</span>
                                  <ArrowRight className="h-3.5 w-3.5 text-[#028aa5] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                                </div>
                                <p className="mt-0.5 text-xs text-[#0f172a]/60 line-clamp-2">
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
          })}
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition lg:hidden ${
            isOverDarkHero
              ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
              : 'border-[#0f172a]/12 bg-white text-[#0f172a] hover:bg-[#F4F7FA]'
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
            className="pointer-events-auto mt-2 overflow-hidden rounded-2xl border border-[#0f172a]/10 bg-white/95 shadow-2xl shadow-[#0f172a]/10 backdrop-blur-xl lg:hidden"
          >
            <div className="max-h-[75vh] overflow-y-auto px-4 py-4 space-y-4">
              {NAV_MENUS.map((menu) => (
                <div key={menu.label} className="space-y-1.5">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#028aa5]">
                    {menu.label}
                  </div>
                  <div className="grid gap-1 pl-1">
                    {menu.items.map((item) => (
                      <Link
                        key={item.href}
                        to={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="rounded-lg px-2.5 py-1.5 text-sm font-medium text-[#0f172a]/85 hover:bg-[#F4F7FA]"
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
