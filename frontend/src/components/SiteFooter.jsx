import { ArrowUpRight, BriefcaseBusiness, Camera, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'

const currentYear = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link className="brand brand-light" to="/">
            <span className="brand-mark">H</span>
            <span className="brand-copy"><strong>heaven</strong><small>APARTMENTS</small></span>
          </Link>
          <p>Find a place that feels like yours.<br />Thoughtful stays, wherever life takes you.</p>
        </div>
        <div className="footer-links">
          <div><h3>Explore</h3><Link to="/discover">Find a stay</Link><Link to="/compare">Compare homes</Link><Link to="/assistant">Smart search</Link><Link to="/price-estimate">Rental estimate</Link><Link to="/about">About us</Link></div>
          <div><h3>For hosts</h3><Link to="/owner">List your property</Link><Link to="/owner/bookings">Host dashboard</Link><Link to="/contact">Host support</Link></div>
          <div><h3>Say hello</h3><a href="mailto:hello@heavenapartments.pk"><Mail size={15} /> hello@heavenapartments.pk</a><Link to="/contact">Contact us <ArrowUpRight size={14} /></Link><div className="social-links"><a href="https://www.instagram.com/" aria-label="Instagram"><Camera size={17} /></a><a href="https://www.linkedin.com/" aria-label="LinkedIn"><BriefcaseBusiness size={17} /></a></div></div>
        </div>
      </div>
      <div className="container footer-bottom"><span>© {currentYear} Heaven Apartments. Made with care in Pakistan.</span><span>Demo marketplace · Secure stays, better journeys.</span></div>
    </footer>
  )
}
