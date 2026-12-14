import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  CalendarDays,
  Check,
  CircleHelp,
  CreditCard,
  Heart,
  Home,
  LogOut,
  MessageCircle,
  Plus,
  ShieldCheck,
  Star,
  UserRound,
} from 'lucide-react'
import { ApartmentCard } from '../components/ApartmentCard.jsx'
import { apartments, imageUrl } from '../data/apartments.js'
import { useApp } from '../hooks/useApp.js'
import { calculateStay, formatDate, formatPrice, todayISO } from '../utils/format.js'

export function BookingPage() {
  const { listingId } = useParams()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { addDemoBooking } = useApp()
  const apartment = apartments.find((item) => item.id === listingId)
  const [checkIn, setCheckIn] = useState(params.get('checkIn') || '')
  const [checkOut, setCheckOut] = useState(params.get('checkOut') || '')
  const [guests, setGuests] = useState(Number(params.get('guests') || 1))
  const [guestName, setGuestName] = useState('')
  const [guestEmail, setGuestEmail] = useState('')
  const [error, setError] = useState('')
  if (!apartment) return <main className="container page-main"><h1>Stay not found</h1><Link to="/discover">Explore stays</Link></main>
  const stay = calculateStay(checkIn, checkOut, apartment.price)
  const serviceFee = stay ? Math.round(stay.total * 0.08) : 0

  const submitBooking = (event) => {
    event.preventDefault()
    if (!stay) {
      setError('Choose a check-out date after your check-in date.')
      return
    }
    if (new Date(`${checkIn}T00:00:00`) < new Date(`${todayISO()}T00:00:00`)) {
      setError('Check-in must be today or a future date.')
      return
    }
    if (!guestName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail)) {
      setError('Add your name and a valid email address to continue.')
      return
    }
    const booking = {
      id: `HA-${Date.now().toString().slice(-7)}`,
      apartmentId: apartment.id,
      checkIn,
      checkOut,
      guests,
      total: stay.total + serviceFee,
      status: 'Confirmed · demo',
      createdAt: new Date().toISOString(),
    }
    addDemoBooking(booking)
    navigate('/confirmation', { state: { booking, guestName } })
  }

  return (
    <main className="page-main container booking-page">
      <div className="breadcrumbs"><Link to={`/apartments/${apartment.id}`}><ArrowLeft size={14} /> Back to stay</Link><span>/</span><span>Review your stay</span></div>
      <p className="eyebrow">ONE STEP FROM A CHANGE OF SCENE</p><h1>Review your <em>stay.</em></h1>
      <form className="checkout-layout" onSubmit={submitBooking} noValidate>
        <div className="checkout-main">
          <section className="checkout-section"><span className="section-number">01</span><div><h2>Your dates and guests</h2><p>Make sure everything looks right.</p><div className="checkout-fields"><label>Check in<input type="date" min={todayISO()} value={checkIn} onChange={(event) => setCheckIn(event.target.value)} required /></label><label>Check out<input type="date" min={checkIn || todayISO()} value={checkOut} onChange={(event) => setCheckOut(event.target.value)} required /></label><label>Guests<select value={guests} onChange={(event) => setGuests(Number(event.target.value))}>{Array.from({ length: apartment.guests }, (_, index) => <option value={index + 1} key={index}>{index + 1} guest{index ? 's' : ''}</option>)}</select></label></div></div></section>
          <section className="checkout-section"><span className="section-number">02</span><div><h2>Your details</h2><p>For your demo confirmation only. These details are not saved.</p><div className="checkout-fields guest-details"><label>Full name<input autoComplete="name" value={guestName} onChange={(event) => setGuestName(event.target.value)} placeholder="Your name" required /></label><label>Email address<input autoComplete="email" type="email" value={guestEmail} onChange={(event) => setGuestEmail(event.target.value)} placeholder="you@example.com" required /></label></div></div></section>
          <section className="checkout-section"><span className="section-number">03</span><div><h2>Payment method</h2><p>This is a demo booking. No payment details are requested or collected.</p><div className="demo-payment-note"><CreditCard size={19} /><span><strong>Demo payment</strong><small>Payment processing will be added with the backend integration.</small></span><span className="demo-pill">DEMO</span></div></div></section>
          {error && <div className="form-error" role="alert">{error}</div>}
          <button className="button button-primary checkout-submit" type="submit">Confirm demo booking <ArrowRight size={17} /></button>
          <p className="checkout-disclaimer"><ShieldCheck size={15} /> Nothing is charged. Booking is stored only for this demo session.</p>
        </div>
        <aside className="checkout-summary"><img src={imageUrl(apartment.image, 700)} alt={apartment.name} /><span className="summary-location"><Star size={14} fill="currentColor" /> {apartment.rating} · {apartment.area}, {apartment.city}</span><h2>{apartment.name}</h2><div className="summary-divider" /><div className="summary-line"><span>Check in</span><strong>{checkIn ? formatDate(new Date(`${checkIn}T00:00:00`)) : 'Choose date'}</strong></div><div className="summary-line"><span>Check out</span><strong>{checkOut ? formatDate(new Date(`${checkOut}T00:00:00`)) : 'Choose date'}</strong></div><div className="summary-line"><span>Guests</span><strong>{guests}</strong></div><div className="summary-divider" /><div className="summary-line"><span>{stay ? `${stay.days} nights` : 'Stay total'}</span><strong>{stay ? formatPrice(stay.total) : '—'}</strong></div><div className="summary-line"><span>Service fee</span><strong>{stay ? formatPrice(serviceFee) : '—'}</strong></div><div className="summary-divider" /><div className="summary-line summary-total"><span>Total · demo</span><strong>{stay ? formatPrice(stay.total + serviceFee) : '—'}</strong></div></aside>
      </form>
    </main>
  )
}

export function ConfirmationPage() {
  const { state } = useLocation()
  const booking = state?.booking
  const apartment = apartments.find((item) => item.id === booking?.apartmentId)
  return <main className="page-main container confirmation-page"><div className="confirmation-card"><span className="confirmation-check"><Check size={28} /></span><p className="eyebrow">YOUR DEMO BOOKING IS IN</p><h1>Something lovely<br />to look forward to.</h1><p className="confirmation-copy">Your demo booking has been confirmed locally. No payment was taken and no reservation was sent to a backend.</p>{booking && apartment && <div className="confirmation-summary"><img src={imageUrl(apartment.image, 600)} alt="" /><div><strong>{apartment.name}</strong><span>{formatDate(new Date(`${booking.checkIn}T00:00:00`))} — {formatDate(new Date(`${booking.checkOut}T00:00:00`))}</span><span>Booking reference · {booking.id}</span><b>{formatPrice(booking.total)}</b></div></div>}<div className="confirmation-actions"><Link className="button button-primary" to="/dashboard/bookings">View my bookings <ArrowRight size={16} /></Link><Link className="button button-outline" to="/discover">Keep exploring</Link></div><span className="demo-note">Demo experience · This is not a real reservation</span></div></main>
}

const customerLinks = [
  { label: 'Overview', path: '/dashboard', icon: Home },
  { label: 'My bookings', path: '/dashboard/bookings', icon: CalendarDays },
  { label: 'Saved homes', path: '/dashboard/wishlist', icon: Heart },
  { label: 'Messages', path: '/dashboard/messages', icon: MessageCircle },
  { label: 'My reviews', path: '/dashboard/reviews', icon: Star },
  { label: 'Notifications', path: '/dashboard/notifications', icon: Bell },
  { label: 'My profile', path: '/dashboard/profile', icon: UserRound },
]

export function CustomerPage({ active = 'Overview' }) {
  const { wishlist, demoBookings } = useApp()
  const [notice, setNotice] = useState('')
  const saved = apartments.filter((apartment) => wishlist.includes(apartment.id))

  const content = useMemo(() => {
    if (active === 'Saved homes') return <><div className="dashboard-page-heading"><div><p className="eyebrow">YOUR SHORTLIST</p><h1>Saved homes</h1><p>Places you’d like to come back to.</p></div></div>{saved.length ? <div className="apartment-grid">{saved.map((item, index) => <ApartmentCard apartment={item} index={index} key={item.id} />)}</div> : <DashboardEmpty icon={Heart} title="A good place to start" copy="Save homes you love while you explore. They’ll be waiting for you here." action={<Link className="button button-primary" to="/discover">Explore stays</Link>} />}</>
    if (active === 'My bookings') return <><div className="dashboard-page-heading"><div><p className="eyebrow">YOUR UPCOMING PLANS</p><h1>My bookings</h1><p>Your demo bookings appear here for this session.</p></div></div>{demoBookings.length ? <div className="booking-history">{demoBookings.map((booking) => {const home=apartments.find((item)=>item.id===booking.apartmentId);return <article className="booking-history-card" key={booking.id}><img src={imageUrl(home.image,500)} alt="" /><div><span className="booking-status">{booking.status}</span><h3>{home.name}</h3><p>{formatDate(new Date(`${booking.checkIn}T00:00:00`))} — {formatDate(new Date(`${booking.checkOut}T00:00:00`))} · {booking.guests} guests</p><small>Reference {booking.id}</small></div><strong>{formatPrice(booking.total)}</strong></article>})}</div> : <DashboardEmpty icon={CalendarDays} title="Your next stay starts here" copy="When you make a demo booking, the details will be saved here for this session." action={<Link className="button button-primary" to="/discover">Find a stay</Link>} />}</>
    if (active === 'Messages') return <><div className="dashboard-page-heading"><div><p className="eyebrow">A LITTLE LOCAL KNOW-HOW</p><h1>Your messages</h1><p>Conversations with hosts, all in one place.</p></div></div><MessagesPanel /></>
    if (active === 'My reviews') return <ReviewPanel />
    if (active === 'Notifications') return <><div className="dashboard-page-heading"><div><p className="eyebrow">GOOD TO KNOW</p><h1>Notifications</h1><p>Updates about your stays and saved homes.</p></div></div><div className="notification-card"><span className="notification-icon"><SparkleIcon /></span><div><strong>Welcome to Heaven</strong><p>Your next thoughtful stay is just around the corner. Start exploring homes across Pakistan.</p><small>Just now · Demo notification</small></div></div></>
    if (active === 'My profile') return <ProfilePanel setNotice={setNotice} notice={notice} />
    return <><div className="dashboard-page-heading"><div><p className="eyebrow">YOUR HEAVEN, IN ONE PLACE</p><h1>Good afternoon.</h1><p>Here’s what’s happening with your stays.</p></div><Link className="button button-primary" to="/discover">Find a stay <ArrowRight size={16} /></Link></div><div className="customer-stats"><Stat label="Upcoming stays" value={demoBookings.length} icon={CalendarDays} /><Stat label="Saved homes" value={wishlist.length} icon={Heart} /><Stat label="Your reviews" value="—" icon={Star} /></div><section className="dashboard-welcome"><div><span className="welcome-icon"><Heart size={20} /></span><h2>A place you’ll remember</h2><p>Browse thoughtful stays, save your favourites and plan your next trip at your own pace.</p><Link className="text-link" to="/discover">Explore homes across Pakistan <ArrowRight size={15} /></Link></div><img src={imageUrl('photo-1600607687939-ce8a6c25118c',600)} alt="A calm, light-filled living space" /></section><section className="dashboard-bottom-section"><div className="dashboard-section-title"><div><h2>Your next stays</h2><p>Confirmed demo bookings</p></div><Link to="/dashboard/bookings" className="text-link">View all <ArrowRight size={14} /></Link></div>{demoBookings.length ? demoBookings.slice(0,2).map((booking)=>{const home=apartments.find((item)=>item.id===booking.apartmentId);return <BookingListItem key={booking.id} booking={booking} home={home}/>}) : <p className="muted-copy">Nothing planned yet. The best stories start somewhere new.</p>}</section></>
  }, [active, saved, demoBookings, wishlist, notice])

  return <main className="dashboard-shell"><aside className="dashboard-sidebar"><div className="dashboard-user"><span className="avatar avatar-large">G</span><div><strong>Guest explorer</strong><small>Demo account</small></div></div><nav aria-label="Customer dashboard">{customerLinks.map(({label,path,icon:Icon})=><Link className={`dashboard-nav-link ${active===label?'active':''}`} to={path} key={label}><Icon size={17}/>{label}{label==='Saved homes'&&wishlist.length>0&&<span>{wishlist.length}</span>}</Link>)}</nav><div className="sidebar-bottom"><Link className="dashboard-nav-link" to="/"><LogOut size={17}/>Back to exploring</Link><div className="dashboard-help"><CircleHelp size={17}/><span>Need a hand?<Link to="/contact">Talk to our team</Link></span></div></div></aside><section className="dashboard-content">{content}</section></main>
}

export function OwnerPage() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const ownerRoutes = {
    'Overview': '/owner',
    'My properties': '/owner/properties',
    'Add a property': '/owner/properties/new',
    'Edit property': '/owner/properties/edit',
    'Bookings': '/owner/bookings',
    'Availability': '/owner/availability',
    'Earnings': '/owner/earnings',
  }
  const active = pathname === '/owner'
    ? 'Overview'
    : pathname === '/owner/properties/new'
      ? 'Add a property'
      : pathname === '/owner/properties/edit'
        ? 'Edit property'
        : Object.entries(ownerRoutes).find(([, route]) => route === pathname)?.[0] ?? 'Overview'
  const setActive = (section) => navigate(ownerRoutes[section] ?? '/owner')
  const items = ['Overview', 'My properties', 'Bookings', 'Availability', 'Earnings']
  const ownerContent = active === 'Overview'
    ? <><div className="customer-stats"><Stat label="Active homes" value="2" icon={Home}/><Stat label="Upcoming stays" value="6" icon={CalendarDays}/><Stat label="This month" value="PKR 385k" icon={Star}/></div><div className="owner-demo-notice"><ShieldCheck size={18}/><span><strong>Demo host dashboard</strong><small>Listing, booking and earnings data here is illustrative. Backend host tools are not connected.</small></span></div><OwnerProperties/></>
    : active === 'My properties'
      ? <OwnerProperties editable setActive={setActive}/>
      : active === 'Add a property' || active === 'Edit property'
        ? <OwnerListingForm editing={active === 'Edit property'}/>
        : active === 'Bookings'
          ? <OwnerBookings/>
          : active === 'Availability'
            ? <OwnerAvailability/>
            : <OwnerEarnings/>
  return <main className="dashboard-shell"><aside className="dashboard-sidebar"><div className="dashboard-user"><span className="avatar avatar-large">H</span><div><strong>Host studio</strong><small>Demo owner account</small></div></div><nav aria-label="Owner navigation">{items.map((item,index)=>{const Icon=[Home,Home,CalendarDays,CalendarDays,Star][index];return <button className={`dashboard-nav-link ${active===item?'active':''}`} key={item} onClick={()=>setActive(item)} type="button"><Icon size={17}/>{item}</button>})}</nav><div className="sidebar-bottom"><Link className="dashboard-nav-link" to="/"><ArrowLeft size={17}/>Back to site</Link><p className="demo-note">All host data is illustrative.</p></div></aside><section className="dashboard-content"><div className="dashboard-page-heading"><div><p className="eyebrow">YOUR SPACE, YOUR WAY</p><h1>{active === 'Overview' ? 'Host overview' : active}</h1><p>A calm place to manage your stays and see how you’re doing.</p></div><button className="button button-primary" type="button" onClick={()=>setActive('Add a property')}><Plus size={16}/> Add a property</button></div>{ownerContent}</section></main>
}

function OwnerProperties({editable=false,setActive=()=>{}}){return <section className="owner-properties"><div className="dashboard-section-title"><div><h2>Your homes</h2><p>Listings in the demo account</p></div></div>{apartments.slice(0,2).map((home)=><article className="owner-property-row" key={home.id}><img src={imageUrl(home.image,400)} alt=""/><div><strong>{home.name}</strong><span>{home.area}, {home.city} · {home.bedrooms} bedrooms</span><small><span className="status-dot"/> Listed · Demo</small></div>{editable&&<button className="button button-outline" onClick={()=>setActive('Edit property')} type="button">Edit listing</button>}</article>)}</section>}

function OwnerListingForm({editing}){const [submitted,setSubmitted]=useState(false);const [form,setForm]=useState({name:editing?'The Gulberg Residence':'',city:editing?'Lahore':'',area:editing?'Gulberg III':'',bedrooms:editing?'2':'',dailyRate:editing?'14500':''});const update=(key,value)=>setForm((current)=>({...current,[key]:value}));return <form className="profile-form owner-listing-form" onSubmit={(event)=>{event.preventDefault();setSubmitted(true)}}><p className="demo-note">Demo listing editor · Draft details are not published or saved.</p><label>Property name<input required value={form.name} onChange={(event)=>update('name',event.target.value)}/></label><div className="checkout-fields"><label>City<select required value={form.city} onChange={(event)=>update('city',event.target.value)}><option value="">Choose city</option><option>Lahore</option><option>Islamabad</option><option>Karachi</option></select></label><label>Neighbourhood<input required value={form.area} onChange={(event)=>update('area',event.target.value)}/></label><label>Bedrooms<input required min="1" max="10" type="number" value={form.bedrooms} onChange={(event)=>update('bedrooms',event.target.value)}/></label><label>Daily rate · PKR<input required min="1000" type="number" value={form.dailyRate} onChange={(event)=>update('dailyRate',event.target.value)}/></label></div><label>About this place<textarea rows="4" placeholder="What makes this home special?"/></label><button className="button button-primary" type="submit">{editing?'Preview listing changes':'Preview new listing'}</button>{submitted&&<p className="form-success" role="status"><Check size={15}/>Demo draft preview ready. No listing has been saved.</p>}</form>}

function OwnerBookings(){return <section className="owner-properties"><div className="dashboard-section-title"><div><h2>Upcoming stays</h2><p>Illustrative host bookings</p></div></div>{[['HA-26018','The Gulberg Residence','21–24 Dec · 2 guests','Confirmed'],['HA-26021','Sunlit Suite in DHA','28–31 Dec · 1 guest','Awaiting host'],['HA-26025','The Gulberg Residence','04–08 Jan · 4 guests','Confirmed']].map(([id,name,dates,status])=><article className="owner-property-row" key={id}><span className="booking-date-icon"><CalendarDays size={18}/></span><div><strong>{name}</strong><span>{dates} · {id}</span><small>{status}</small></div><button className="button button-outline" type="button" onClick={(event)=>event.currentTarget.textContent='Details viewed'}>View stay</button></article>)}</section>}

function OwnerAvailability(){const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];return <section className="availability-panel"><div className="dashboard-section-title"><div><h2>December 2026</h2><p>Availability calendar · illustrative listing schedule</p></div><div className="calendar-legend"><span><i/> Available</span><span><i/> Reserved</span></div></div><div className="availability-grid">{days.map((day)=><strong key={day}>{day}</strong>)}{Array.from({length:35},(_,index)=><span className={index%11===5||index%13===7?'reserved':''} key={index}>{index<4||index>34?'':index-3}</span>)}</div><p className="demo-note">Changes to availability are not connected to the booking backend.</p></section>}

function OwnerEarnings(){const bars=[42,56,48,70,62,88,74,96,79,100,83,91];return <><div className="customer-stats"><Stat label="This month" value="PKR 385k" icon={Star}/><Stat label="Pending payout" value="PKR 92k" icon={CalendarDays}/><Stat label="Occupancy" value="78%" icon={Home}/></div><section className="earnings-panel"><div className="dashboard-section-title"><div><h2>Earnings overview</h2><p>Illustrative monthly gross earnings · PKR</p></div><span className="demo-pill">DEMO DATA</span></div><div className="earnings-chart" aria-label="Earnings chart for twelve months">{bars.map((height,index)=><div key={index}><span style={{height:`${height}%`}}/><small>{['J','F','M','A','M','J','J','A','S','O','N','D'][index]}</small></div>)}</div><p className="demo-note">Host earnings and payout processing will be connected in a future backend phase.</p></section></>}

function MessagesPanel(){const [selected,setSelected]=useState('The Gulberg Residence');const [message,setMessage]=useState('');const [sent,setSent]=useState([]);return <div className="messages-panel"><aside><strong>Demo conversations</strong>{['The Gulberg Residence','Blue Area City Loft'].map((name)=><button className={selected===name?'active':''} key={name} onClick={()=>setSelected(name)} type="button"><span className="avatar">{name[0]}</span><span><b>{name}</b><small>Host conversation · demo</small></span></button>)}</aside><section><div className="message-thread-heading"><span className="avatar">{selected[0]}</span><div><strong>{selected}</strong><small>Host messages are a demo interface</small></div></div><div className="message-thread"><p className="message-bubble host-bubble">Hello! Thanks for your interest. Let me know if you have any questions about the neighbourhood.</p>{sent.map((item,index)=><p className="message-bubble guest-bubble" key={index}>{item}</p>)}</div><form onSubmit={(event)=>{event.preventDefault();if(message.trim()){setSent((current)=>[...current,message.trim()]);setMessage('')}}}><input aria-label="Write a message" value={message} onChange={(event)=>setMessage(event.target.value)} placeholder="Write a message…"/><button className="button button-primary" type="submit">Send <ArrowRight size={14}/></button></form><small className="demo-note">Messages are local to this session and not sent to a host.</small></section></div>}

function ProfilePanel({notice,setNotice}){const [name,setName]=useState('Guest explorer');const [email,setEmail]=useState('');return <><div className="dashboard-page-heading"><div><p className="eyebrow">THE DETAILS THAT MAKE IT YOU</p><h1>Profile settings</h1><p>Manage your demo profile preferences.</p></div></div><form className="profile-form" onSubmit={(event)=>{event.preventDefault();setNotice('Your preferences were updated for this demo session.')}}><div className="profile-avatar-row"><span className="avatar avatar-large">G</span><div><strong>Your profile</strong><p>Demo details are not sent to a server.</p></div></div><label>Display name<input value={name} onChange={(event)=>setName(event.target.value)}/></label><label>Email address<input type="email" placeholder="Optional for this demo" value={email} onChange={(event)=>setEmail(event.target.value)}/></label><label>Preferred city<select defaultValue=""><option value="">Choose a city</option><option>Lahore</option><option>Islamabad</option><option>Karachi</option></select></label><button className="button button-primary" type="submit">Save preferences</button>{notice&&<p className="form-success" role="status"><Check size={15}/>{notice}</p>}</form></>}

function ReviewPanel(){const [rating,setRating]=useState(5);const [review,setReview]=useState('');const [submitted,setSubmitted]=useState(false);return <><div className="dashboard-page-heading"><div><p className="eyebrow">THE DETAILS THAT HELP OTHERS</p><h1>Your reviews</h1><p>Share a note about a stay you enjoyed.</p></div></div><form className="profile-form" onSubmit={(event)=>{event.preventDefault();if(review.trim())setSubmitted(true)}}><strong className="review-form-title">Leave a demo review</strong><p className="demo-note">Reviews are illustrative in this frontend; they are not published or saved.</p><label>Rating<select value={rating} onChange={(event)=>setRating(Number(event.target.value))}>{[5,4,3,2,1].map((value)=><option key={value} value={value}>{value} star{value===1?'':'s'}</option>)}</select></label><label>Your note<textarea rows="4" value={review} onChange={(event)=>setReview(event.target.value)} placeholder="What made the stay memorable?"/></label><button className="button button-primary" type="submit">Preview review</button>{submitted&&<p className="form-success" role="status"><Check size={15}/>Demo review preview ready · {rating} stars</p>}</form></>}

function Stat({label,value,icon:Icon}){return <article className="stat-card"><span><Icon size={18}/></span><div><small>{label}</small><strong>{value}</strong></div></article>}
function DashboardEmpty({icon:Icon,title,copy,action}){return <div className="dashboard-empty"><span><Icon size={23}/></span><h2>{title}</h2><p>{copy}</p>{action}</div>}
function BookingListItem({booking,home}){return <article className="booking-list-item"><img src={imageUrl(home.image,350)} alt=""/><div><strong>{home.name}</strong><span>{formatDate(new Date(`${booking.checkIn}T00:00:00`))} — {formatDate(new Date(`${booking.checkOut}T00:00:00`))}</span></div><span className="booking-status">{booking.status}</span></article>}
function SparkleIcon(){return <Check size={17}/>}
