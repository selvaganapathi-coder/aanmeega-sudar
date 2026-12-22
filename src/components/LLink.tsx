import { Link, NavLink, type LinkProps, type NavLinkProps } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider.tsx'

/** Internal link that keeps the active language prefix. */
export function LLink({ to, ...rest }: LinkProps) {
  const { lp } = useI18n()
  const href = typeof to === 'string' ? lp(to) : to
  return <Link to={href} {...rest} />
}

export function LNavLink({ to, ...rest }: NavLinkProps) {
  const { lp } = useI18n()
  const href = typeof to === 'string' ? lp(to) : to
  return <NavLink to={href} {...rest} />
}
