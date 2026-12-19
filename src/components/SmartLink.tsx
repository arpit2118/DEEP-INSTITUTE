import { forwardRef, type AnchorHTMLAttributes, type MouseEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { scrollToSection } from '../lib/scroll'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

/**
 * One link component for every destination:
 *  - "/#section" → smooth-scrolls on the homepage, navigates home otherwise
 *  - "/route"    → client-side route
 *  - tel:, mailto:, https: → native anchor (external links open in a new tab)
 */
export const SmartLink = forwardRef<HTMLAnchorElement, Props>(function SmartLink(
  { href, onClick, children, ...rest },
  ref,
) {
  const location = useLocation()
  const isExternal = /^https?:\/\//.test(href)
  const isNative = isExternal || /^(tel|mailto):/.test(href)

  if (isNative) {
    return (
      <a
        ref={ref}
        href={href}
        onClick={onClick}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {children}
      </a>
    )
  }

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    const [path, hash] = href.split('#')
    if (hash && (path === '' || path === location.pathname)) {
      if (scrollToSection(hash)) {
        e.preventDefault()
        window.history.replaceState(null, '', hash === 'top' ? location.pathname : `#${hash}`)
      }
    }
  }

  return (
    <Link ref={ref} to={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  )
})
