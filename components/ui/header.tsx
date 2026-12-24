'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { ArrowRight, ChevronDown, Download, Github } from 'lucide-react'

import CompareMark from '@/components/compare/CompareMark'
import FooterWordmark from '@/components/ui/FooterWordmark'
import NavItemIcon from './NavItemIcon'
import MobileMenu from './mobile-menu'
import ThemeToggle from '@/components/ui/ThemeToggle'
import TranslateButton from './TranslateButton'
import {
  headerDirectLinks,
  headerDropdownGroups,
  type HeaderDropdownGroup,
  type NavItem,
} from './nav-data'

type DropdownKey = (typeof headerDropdownGroups)[number]['key'] | null

const GITHUB_URL = 'https://github.com/Trooper-AI/trooper-core'

/**
 * The site header. On pages that open with a sky hero (`overHero`) it sits clear on the
 * sky in white; past the hero, and on every other page, it takes the page's own surface.
 */
export default function Header({ overHero = false }: { overHero?: boolean }) {
  const pathname = usePathname()
  const [onSky, setOnSky] = useState(overHero)
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setOpenDropdown(null)
  }, [pathname])

  useEffect(() => {
    if (!overHero) {
      setOnSky(false)
      return
    }
    // Clear only at the very top, so the header never floats over hero text.
    const update = () => setOnSky(window.scrollY <= 8)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [overHero, pathname])

  useEffect(() => {
    if (!openDropdown) return
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (navRef.current?.contains(target)) return
      setOpenDropdown(null)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenDropdown(null)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [openDropdown])

  const quietButton = onSky
    ? 'text-white/90 hover:bg-white/15 hover:text-white'
    : 'text-ink-muted hover:bg-canvas-warm hover:text-ink'

  return (
    <header translate="no" className="notranslate site-header fixed inset-x-0 top-0 z-[200] w-full">
      <div className="site-header-frame" data-over-hero={onSky}>
        {/* Keep overflow visible so dropdowns can extend below the header row. */}
        <div className="rail relative flex h-14 items-center gap-3 overflow-visible sm:h-16 sm:gap-4">
          <a href="/" className="inline-flex shrink-0 items-center" aria-label="Trooper">
            <FooterWordmark variant={onSky ? 'nav-dark' : 'nav'} />
          </a>

          <nav ref={navRef} className="relative ml-4 hidden min-w-0 flex-1 items-center lg:flex" aria-label="Primary">
            <ul className="flex items-center gap-0.5">
              {headerDropdownGroups.map((group) => (
                <NavDropdownItem
                  key={group.key}
                  group={group}
                  isOpen={openDropdown === group.key}
                  onToggle={() => setOpenDropdown((current) => current === group.key ? null : group.key)}
                  onHover={() => setOpenDropdown(group.key)}
                  onClose={() => setOpenDropdown(null)}
                  onSky={onSky}
                />
              ))}
              {headerDirectLinks.map((link) => (
                <li key={link.href} className="relative z-10">
                  <NavLink href={link.href} label={link.label} onNavigate={() => setOpenDropdown(null)} onSky={onSky} />
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-10 ml-auto flex min-w-0 shrink-0 items-center gap-0.5 sm:gap-1">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Trooper core on GitHub"
              className={`hidden h-10 w-10 items-center justify-center rounded-full transition-colors sm:inline-flex ${quietButton}`}
            >
              <Github className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden />
            </a>
            <TranslateButton className={quietButton} />
            <ThemeToggle className={quietButton} />
            <a
              href="https://app.trooper.so"
              target="_blank"
              rel="noopener noreferrer"
              className={`plausible-event-name=Sign+In plausible-event-location=Header hidden min-h-10 shrink-0 items-center rounded-full px-3 text-sm font-medium transition-colors lg:inline-flex ${quietButton}`}
            >
              Sign in
            </a>
            <a
              href="/download"
              className={`plausible-event-name=Download plausible-event-location=Header ml-1 inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full px-4 text-[13px] font-semibold transition-colors sm:min-h-10 sm:text-sm ${onSky ? 'hero-cta-primary' : 'btn-ink'}`}
            >
              <Download className="h-4 w-4" strokeWidth={2.25} aria-hidden />
              Download
            </a>
            <MobileMenu onSky={onSky} />
          </div>
        </div>
      </div>
    </header>
  )
}

function NavDropdownItem({
  group,
  isOpen,
  onToggle,
  onHover,
  onClose,
  onSky = false,
}: {
  group: HeaderDropdownGroup
  isOpen: boolean
  onToggle: () => void
  onHover: () => void
  onClose: () => void
  onSky?: boolean
}) {
  const { label, items } = group
  const lastPointerType = useRef<string | null>(null)

  return (
    <li className={`relative ${isOpen ? 'z-30' : 'z-10'}`}>
      <button
        type="button"
        onPointerDown={(event) => { lastPointerType.current = event.pointerType }}
        onClick={() => {
          // Mouse users have already opened this menu by hovering. Keep it open
          // on click; touch and keyboard users still get a true toggle.
          if (lastPointerType.current === 'mouse' && isOpen) {
            lastPointerType.current = null
            return
          }
          lastPointerType.current = null
          onToggle()
        }}
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') onHover()
        }}
        aria-expanded={isOpen}
        aria-controls={`${group.key}-nav-menu`}
        data-nav-dropdown-toggle
        className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors ${
          onSky
            ? isOpen ? 'bg-white/15 text-white' : 'text-white/90 hover:bg-white/15 hover:text-white'
            : isOpen ? 'bg-canvas-warm text-ink' : 'text-ink-muted hover:bg-canvas-warm hover:text-ink'
        }`}
      >
        {label}
        <ChevronDown className={`h-3.5 w-3.5 opacity-60 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} aria-hidden />
      </button>

      {isOpen ? (
        <div
          id={`${group.key}-nav-menu`}
          className={`absolute top-full z-20 ${group.variant === 'features' ? 'left-0 w-[min(44rem,calc(100vw-2rem))] translate-x-0' : 'left-1/2 w-[min(37rem,calc(100vw-2rem))] -translate-x-1/2'} pt-3`}
          role="menu"
          data-nav-dropdown-panel
          data-nav-align={group.variant === 'features' ? 'left' : 'center'}
        >
          <div className={`trooper-nav-panel max-h-[min(88vh,52rem)] overflow-y-auto rounded-[22px] border border-black/[0.08] bg-white text-slate-900 shadow-xl`}>
            {group.variant === 'catalog' ? (
              <div className="grid grid-cols-2 gap-x-2 gap-y-1 p-3.5 sm:p-4">
                {items.map((item) => <NavPluginCard key={item.href} item={item} onClose={onClose} />)}
              </div>
            ) : group.variant === 'features' ? (
              <>
                <div className="px-5 pb-2 pt-5">
                  <p className={`text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400`}>The platform</p>
                  <p className={`mt-1 text-[16px] font-semibold tracking-[-0.02em] text-slate-900`}>Made to carry work through.</p>
                </div>
                <div className="grid grid-cols-1 gap-1 px-3 pb-3 sm:grid-cols-2 sm:px-4 xl:grid-cols-3">
                  {items.map((item) => <NavFeatureLink key={item.href} item={item} onClose={onClose} />)}
                </div>
              </>
            ) : (
              <div className="grid grid-cols-1 gap-4 p-3.5 sm:grid-cols-2 sm:gap-3 sm:p-4">
                {group.sections?.map((section) => (
                  <section key={section.label} className="min-w-0">
                    <h3 className={`mb-1 px-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400`}>{section.label}</h3>
                    <div className="flex flex-col gap-0.5">
                      {section.items.map((item) => <NavPluginCard key={item.href} item={item} onClose={onClose} />)}
                    </div>
                  </section>
                ))}
              </div>
            )}
            <div className={`trooper-nav-footer flex min-h-12 items-center justify-between gap-4 border-t px-4 py-3 sm:px-5 border-slate-200`}>
              <span className={`truncate text-[13px] text-slate-500`}>{group.footerText}</span>
              <a href={group.footerHref} onClick={onClose} role="menuitem" className={`group inline-flex shrink-0 items-center gap-2 text-sm font-medium transition-colors text-slate-800 hover:text-black`}>
                {group.footerLabel}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </li>
  )
}

function NavPluginCard({ item, onClose }: { item: NavItem; onClose: () => void }) {
  return (
    <a href={item.href} onClick={onClose} role="menuitem" className={`group flex min-h-[56px] items-center gap-3 rounded-xl p-2 transition-colors hover:bg-slate-50`}>
      {item.compareLogo !== undefined ? (
        <CompareMark name={item.title} logo={item.compareLogo ?? undefined} size={40} />
      ) : (
        <span style={{ background: navIconGradient(item) }} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,.3),0_3px_8px_rgba(0,0,0,.14)] transition-transform group-hover:scale-[1.04]">
          <NavItemIcon item={item} className="h-[21px] w-[21px] text-white" />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className={`block text-[14px] font-medium text-slate-900`}>{item.title}</span>
        {item.description ? <span className={`mt-1 block truncate text-[12px] text-slate-500`}>{item.description}</span> : null}
      </span>
    </a>
  )
}

function NavFeatureLink({ item, onClose }: { item: NavItem; onClose: () => void }) {
  return (
    <a href={item.href} onClick={onClose} role="menuitem" className={`group flex min-h-[52px] items-center gap-2.5 rounded-xl px-2 py-1.5 transition-colors hover:bg-slate-50`}>
      <span style={{ background: navIconGradient(item) }} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,.28),0_3px_8px_rgba(0,0,0,.12)] transition-transform group-hover:scale-[1.04]">
        <NavItemIcon item={item} className="h-[18px] w-[18px] text-white" />
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block truncate text-[13px] font-medium text-slate-900`}>{item.title}</span>
        {item.description ? <span className={`mt-0.5 block truncate text-[11px] text-slate-500`}>{item.description}</span> : null}
      </span>
      <ArrowRight className={`h-4 w-4 shrink-0 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-60 text-slate-500`} aria-hidden />
    </a>
  )
}

function navIconGradient(item: NavItem) {
  const color = item.iconColor
  if (/amber|orange|yellow/.test(color)) return 'linear-gradient(140deg, #ffc15e 0%, #f17d43 48%, #c44775 100%)'
  if (/rose|pink|red|fuchsia/.test(color)) return 'linear-gradient(140deg, #ff8297 0%, #e64c83 50%, #714bdd 100%)'
  if (/purple|violet|indigo/.test(color)) return 'linear-gradient(140deg, #c38bf5 0%, #8058df 52%, #305ec4 100%)'
  if (/sky|blue|cyan/.test(color)) return 'linear-gradient(140deg, #65d6e7 0%, #3189de 52%, #314caa 100%)'
  if (/slate|stone|gray/.test(color)) return 'linear-gradient(140deg, #aab9c9 0%, #687d98 48%, #39465e 100%)'
  return 'linear-gradient(140deg, #70dba8 0%, #25a995 48%, #286ec7 100%)'
}

function NavLink({ href, label, onNavigate, onSky }: { href: string; label: string; onNavigate?: () => void; onSky?: boolean }) {
  return (
    <a
      href={href}
      onClick={onNavigate}
      className={`inline-flex items-center whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors ${
        onSky ? 'text-white/90 hover:bg-white/15 hover:text-white' : 'text-ink-muted hover:bg-canvas-warm hover:text-ink'
      }`}
    >
      {label}
    </a>
  )
}
