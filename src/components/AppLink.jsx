import { navigateTo, routeToHref } from '../utils/router'

export default function AppLink({ to, children, onClick, ...props }) {
  const handleClick = (e) => {
    if (onClick) onClick(e)
    if (!e.defaultPrevented) {
      navigateTo(to, e)
    }
  }

  return (
    <a href={routeToHref(to)} onClick={handleClick} {...props}>
      {children}
    </a>
  )
}
