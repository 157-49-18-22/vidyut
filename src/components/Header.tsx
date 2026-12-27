import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { NAV_MENUS } from '../data/content'
import { VidyutekLogo } from './Logo'

export const Header: React.FC = () => {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [hoveredNav, setHoveredNav] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className="pointer-events-none sticky top-0 z-50 w-full px-3 pt-2.5 sm:px-6 lg:px-10"
      onMouseLeave={() => {
        setOpenMenu(null)
        setHoveredNav(null)
      }}
    >
      {/* Sleek Floating Glass Bar */}
      <div
        className={`pointer-events-auto mx-auto flex h-14 w-full items-center justify-between rounded-2xl border px-3 sm:px-5 backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? 'border-[#0A1322]/15 bg-white/90 shadow-[0_12px_36px_rgba(10,19,34,0.1)]'
            : 'border-[#0A1322]/10 bg-white/75 shadow-[0_6px_24px_rgba(10,19,34,0.05)]'
        }`}
      >
        {/* Left Logo */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex shrink-0 items-center gap-2 rounded-xl px-2 py-1 transition hover:bg-[#0A1322]/[0.04]"
        >
          <VidyutekLogo className="h-7 w-7" showWordmark />
        </Link>

        {/* Center Floating Pill Nav */}
        <nav className="hidden items-center gap-0.5 rounded-xl bg-[#0A1322]/[0.04] p-1 lg:flex">
          {NAV_MENUS.map((menu) => {
            const isOpen = openMenu === menu.label
            const isHovered = hoveredNav === menu.label
            const hasActiveChild = menu.items.some(
              (item) => location.pathname === item.href
            )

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
                  className={`relative z-10 inline-flex items-center gap-1 rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                    isOpen || hasActiveChild
                      ? 'text-[#0A1322]'
                      : 'text-[#0A1322]/70 hover:text-[#0A1322]'
                  }`}
                >
                  {(isHovered || isOpen) && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-lg bg-white shadow-sm"
                    />
                  )}
                  <span>{menu.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#00839E]' : 'opacity-60'
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-0 top-full z-50 pt-3"
                    >
                      <div className="w-80 rounded-2xl border border-[#0A1322]/12 bg-white/95 p-2 shadow-2xl shadow-[#0A1322]/12 backdrop-blur-xl">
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
                                    ? 'bg-[#00D8FF]/12'
                                    : 'hover:bg-[#F4F7FA]'
                                }`}
                              >
                                <div className="flex items-center justify-between text-sm font-semibold text-[#0A1322] group-hover:text-[#00839E]">
                                  <span>{item.title}</span>
                                  <ArrowRight className="h-3.5 w-3.5 text-[#00839E] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                                </div>
                                <p className="mt-0.5 text-xs text-[#0A1322]/60 line-clamp-2">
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

          {/*
          <Link
            to="/work"
            onMouseEnter={() => {
              setOpenMenu(null)
              setHoveredNav('Our Work')
            }}
            className={`relative z-10 rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
              location.pathname === '/work'
                ? 'text-[#0A1322]'
                : 'text-[#0A1322]/70 hover:text-[#0A1322]'
            }`}
          >
            {hoveredNav === 'Our Work' && (
              <motion.span
                layoutId="nav-hover-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-lg bg-white shadow-sm"
              />
            )}
            Our Work
          </Link>
          */}
        </nav>

        {/* Right Sleek CTA Pill */}
        {/*
        <div className="hidden items-center gap-2 lg:flex">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-xl bg-[#0A1322] px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#00839E]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#00D8FF] transition-transform group-hover:scale-125" />
            <span>Contact Sales</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#00D8FF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
          </Link>
        </div>
        */}

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#0A1322]/12 bg-white/80 text-[#0A1322] transition hover:bg-[#F4F7FA] lg:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" />
          ) : (
            <Menu className="h-4 w-4" />
          )}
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
            className="pointer-events-auto mt-2 overflow-hidden rounded-2xl border border-[#0A1322]/12 bg-white/95 shadow-2xl shadow-[#0A1322]/12 backdrop-blur-xl lg:hidden"
          >
            <div className="max-h-[75vh] overflow-y-auto px-4 py-4 space-y-4">
              {NAV_MENUS.map((menu) => (
                <div key={menu.label} className="space-y-1.5">
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#00839E]">
                    {menu.label}
                  </div>
                  <div className="grid gap-1 pl-1">
                    {menu.items.map((item) => (
                      <Link
                        key={item.href}
                        to={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="rounded-lg px-2.5 py-1.5 text-sm font-medium text-[#0A1322]/85 hover:bg-[#F4F7FA]"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              {/*
              <div className="pt-3 border-t border-[#0A1322]/10 flex flex-col gap-2">
                <Link
                  to="/work"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-2.5 py-2 text-sm font-medium text-[#0A1322] hover:bg-[#F4F7FA]"
                >
                  Our Work
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A1322] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00D8FF]" />
                  <span>Contact Sales</span>
                  <ArrowUpRight className="h-4 w-4 text-[#00D8FF]" />
                </Link>
              </div>
              */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
