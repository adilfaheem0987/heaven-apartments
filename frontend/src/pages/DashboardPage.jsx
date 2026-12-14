import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bell,
  Building2,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronDown,
  CircleAlert,
  ClipboardList,
  CreditCard,
  LayoutDashboard,
  MapPin,
  Search,
  Shield,
  Users,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { CustomerPage } from './CustomerPages.jsx'
import { apartments, imageUrl } from '../data/apartments.js'
import { formatPrice } from '../utils/format.js'

const chartData = [
  { month: 'Jan', stays: 24, revenue: 230 },
  { month: 'Feb', stays: 31, revenue: 285 },
  { month: 'Mar', stays: 27, revenue: 260 },
  { month: 'Apr', stays: 42, revenue: 350 },
  { month: 'May', stays: 38, revenue: 328 },
  { month: 'Jun', stays: 54, revenue: 430 },
]
const currentDateLabel = new Intl.DateTimeFormat('en-PK',{
  weekday:'long',
  day:'numeric',
  month:'long',
  year:'numeric',
}).format(new Date()).toUpperCase()

const adminSections = [
  { heading: 'OVERVIEW', links: [['Overview', '/admin', LayoutDashboard], ['Analytics', '/admin/analytics', ChartNoAxesCombined]] },
  { heading: 'MARKETPLACE', links: [['Users', '/admin/users', Users], ['Properties', '/admin/properties', Building2], ['Bookings', '/admin/bookings', CalendarDays]] },
  { heading: 'TRUST & SAFETY', links: [['Review queue', '/admin/review', ClipboardList], ['Suspicious listings', '/admin/suspicious', CircleAlert], ['Roles & permissions', '/admin/roles', Shield]] },
]

export function DashboardPage() {
  const { pathname } = useLocation()
  const active = pathname.split('/')[2] ?? ''
  const label = active === 'wishlist' ? 'Saved homes' : active === 'bookings' ? 'My bookings' : active === 'messages' ? 'Messages' : active === 'notifications' ? 'Notifications' : active === 'profile' ? 'My profile' : 'Overview'
  const resolvedLabel = active === 'reviews' ? 'My reviews' : label
  return <CustomerPage active={resolvedLabel} />
}

export function AdminPage() {
  const { pathname } = useLocation()
  const [period, setPeriod] = useState('Last 6 months')
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const active = `/${pathname.split('/').slice(1,3).join('/')}`
  const selected = adminSections.flatMap((section)=>section.links).find((link)=>link[1]===active)
  const pageTitle = selected?.[0] ?? 'Overview'
  const isOverview = pageTitle === 'Overview'

  return <main className="admin-shell"><aside className="admin-sidebar"><Link className="brand" to="/"><span className="brand-mark">H</span><span className="brand-copy"><strong>heaven</strong><small>ADMIN STUDIO</small></span></Link><div className="admin-account"><span className="avatar">SA</span><div><strong>Super admin</strong><small>Platform operations</small></div><ChevronDown size={15}/></div><nav aria-label="Administration">{adminSections.map((section)=><div className="admin-nav-group" key={section.heading}><small>{section.heading}</small>{section.links.map(([label,path,Icon])=><Link className={`admin-nav-link ${active===path?'active':''}`} to={path} key={path}><Icon size={16}/>{label}{label==='Review queue'&&<span className="queue-badge">8</span>}</Link>)}</div>)}</nav><Link className="admin-back-link" to="/"><ArrowRight size={16}/> View marketplace</Link></aside>
    <section className="admin-main"><header className="admin-topbar"><div><span className="admin-breadcrumb">Heaven /</span> {pageTitle}</div><div><span className="admin-demo-chip"><span/> DEMO DATA</span><button aria-label="Notifications" aria-expanded={notificationsOpen} aria-controls="admin-notifications" onClick={()=>setNotificationsOpen((open)=>!open)} type="button"><Bell size={18}/></button><span className="admin-avatar">SA</span></div>{notificationsOpen&&<div className="admin-notification-popover" id="admin-notifications" role="status">Live notifications are not connected in this demo.</div>}</header>
      <div className="admin-content"><div className="dashboard-page-heading"><div><p className="eyebrow">{currentDateLabel}</p><h1>{isOverview?'A clear view of Heaven.':pageTitle}</h1><p>{isOverview?'Your platform, at a glance.':'Review and manage the marketplace demo data.'}</p></div>{isOverview&&<button className="button button-outline" onClick={()=>setPeriod(period==='Last 6 months'?'Last 30 days':'Last 6 months')} type="button"><CalendarDays size={15}/>{period}<ChevronDown size={14}/></button>}</div>
        {isOverview?<><div className="admin-stat-grid"><AdminStat icon={Users} label="Total members" value="2,480" delta="+12.8%"/><AdminStat icon={Building2} label="Active homes" value="684" delta="+8.4%"/><AdminStat icon={CalendarDays} label="Stays this month" value="1,126" delta="+16.2%"/><AdminStat icon={CreditCard} label="Gross bookings" value="48.2M" currency="PKR" delta="+9.6%"/></div><div className="admin-chart-grid"><section className="admin-panel chart-panel"><div className="admin-panel-heading"><div><h2>Marketplace at a glance</h2><p>Bookings and gross value · illustrative</p></div><span className="chart-legend"><i/> Stays <i className="legend-lilac"/> Gross value</span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{top:10,right:8,left:-16,bottom:0}}><defs><linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#4c2996" stopOpacity={0.12}/><stop offset="95%" stopColor="#4c2996" stopOpacity={0}/></linearGradient><linearGradient id="stayFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#c8b9ed" stopOpacity={0.22}/><stop offset="95%" stopColor="#c8b9ed" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#eeedf3" vertical={false}/><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize:12,fill:'#898797'}}/><YAxis axisLine={false} tickLine={false} tick={{fontSize:11,fill:'#898797'}}/><Tooltip contentStyle={{border:'1px solid #eeedf3',borderRadius:10,fontSize:12}}/><Area type="monotone" dataKey="revenue" stroke="#4c2996" strokeWidth={2.2} fill="url(#revenueFill)" name="Gross value (PKR 100k)"/><Area type="monotone" dataKey="stays" stroke="#b09bdf" strokeWidth={2} fill="url(#stayFill)" name="Stays"/></AreaChart></ResponsiveContainer></div></section><section className="admin-panel review-panel"><div className="admin-panel-heading"><div><h2>Needs a closer look</h2><p>Review queue · demo items</p></div><span className="review-count">08</span></div><div className="review-queue">{[['New property submissions','5 waiting',Building2],['Identity checks','2 pending',BadgeCheck],['Flagged listings','1 review',CircleAlert]].map(([label,count,Icon])=><div key={label}><span className="review-icon"><Icon size={16}/></span><span><strong>{label}</strong><small>{count}</small></span><ArrowRight size={15}/></div>)}</div><Link className="text-link" to="/admin/review">Open review queue <ArrowRight size={14}/></Link></section></div><section className="admin-panel listing-panel"><div className="admin-panel-heading"><div><h2>Recently listed homes</h2><p>The latest additions to your marketplace · demo data</p></div><Link className="text-link" to="/admin/properties">View all homes <ArrowRight size={14}/></Link></div><div className="admin-list-table"><div className="admin-list-head"><span>PROPERTY</span><span>HOST</span><span>LOCATION</span><span>STATUS</span><span>RATE / NIGHT</span></div>{apartments.slice(0,4).map((home,index)=><div className="admin-list-row" key={home.id}><img src={imageUrl(home.image,160)} alt=""/><strong>{home.name}</strong><span>{home.host} {index===0&&<BadgeCheck size={13}/>}</span><span><MapPin size={13}/>{home.city}</span><span className="listing-status"><i/>{index===3?'In review':'Active'}</span><strong>{formatPrice(home.price.daily)}</strong></div>)}</div></section></>:<AdminManagementPage title={pageTitle}/>}</div>
    </section></main>
}

function AdminManagementPage({ title }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const data = title === 'Users'
    ? [['Amna Raza', 'Customer', 'Lahore', 'Active'], ['Usman Shah', 'Property owner', 'Islamabad', 'Verified'], ['Sara Khan', 'Customer', 'Karachi', 'Active'], ['Ali Ahmed', 'Property owner', 'Lahore', 'Review']]
    : title === 'Properties' || title === 'Review queue' || title === 'Suspicious listings'
      ? [['The Gulberg Residence', 'Ayesha', 'Lahore', 'Approved'], ['Sunlit Suite in DHA', 'Hamza', 'Lahore', 'Pending'], ['Blue Area City Loft', 'Zara', 'Islamabad', 'Flagged'], ['Clifton Sea View Apartment', 'Mariam', 'Karachi', 'Approved']]
      : [['HA-26014', 'The Gulberg Residence', 'Lahore', 'Confirmed'], ['HA-26013', 'Sunlit Suite in DHA', 'Lahore', 'Upcoming'], ['HA-26012', 'Blue Area City Loft', 'Islamabad', 'Completed']]
  const statuses = [...new Set(data.map((row) => row[3]))]
  const filteredData = data.filter((row) => {
    const matchesQuery = row.join(' ').toLowerCase().includes(query.trim().toLowerCase())
    return matchesQuery && (status === 'all' || row[3] === status)
  })

  return (
    <section className="admin-panel management-panel">
      <div className="management-toolbar">
        <label>
          <Search size={16} />
          <input
            aria-label={`Search ${title}`}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`Search ${title.toLowerCase()}…`}
            value={query}
          />
        </label>
        <select
          aria-label="Filter by status"
          className="button button-outline"
          onChange={(event) => setStatus(event.target.value)}
          value={status}
        >
          <option value="all">All statuses</option>
          {statuses.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </div>
      <div className="admin-management-table">
        <div className="admin-management-head">
          <span>{title === 'Users' ? 'MEMBER' : title === 'Bookings' ? 'BOOKING' : 'PROPERTY / RECORD'}</span>
          <span>{title === 'Users' ? 'ROLE' : title === 'Bookings' ? 'STAY' : 'OWNER / DETAIL'}</span>
          <span>LOCATION</span>
          <span>STATUS</span>
          <span>ACTION</span>
        </div>
        {filteredData.map((row) => (
          <div className="admin-management-row" key={row[0]}>
            <strong>{row[0]}</strong>
            <span>{row[1]}</span>
            <span>{row[2]}</span>
            <span className={`table-status status-${row[3].toLowerCase().replace(' ', '-')}`}>{row[3]}</span>
            <button
              onClick={(event) => {
                event.currentTarget.textContent = title === 'Review queue' || title === 'Suspicious listings' ? 'Reviewed' : 'Open'
              }}
              type="button"
            >
              {title === 'Review queue' || title === 'Suspicious listings' ? 'Review' : 'Open'}
            </button>
          </div>
        ))}
        {filteredData.length === 0 && <p className="management-empty" role="status">No demo records match those filters.</p>}
      </div>
      <p className="demo-note">Illustrative administration interface · Changes are not persisted.</p>
    </section>
  )
}

function AdminStat({icon:Icon,label,value,currency,delta}){return <article className="admin-stat"><span className="admin-stat-icon"><Icon size={18}/></span><small>{label}</small><strong>{currency&&<span className="admin-stat-currency">{currency}</span>}{currency&&' '}{value}</strong><span className="admin-stat-delta"><ArrowUpRight size={13}/>{delta} <i>vs. last month</i></span></article>}
