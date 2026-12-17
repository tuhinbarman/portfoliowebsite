import SiteHeader from './SiteHeader.jsx'
import SiteFooter from './SiteFooter.jsx'

export default function PageLayout({ children }) {
  return <div className="site-shell"><SiteHeader /><main>{children}</main><SiteFooter /></div>
}
