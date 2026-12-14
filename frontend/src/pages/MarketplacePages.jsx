import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowDownWideNarrow,
  ArrowRight,
  BadgeCheck,
  BedDouble,
  Check,
  ChevronDown,
  Heart,
  MapPin,
  Plus,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  X,
} from 'lucide-react'
import { ApartmentCard } from '../components/ApartmentCard.jsx'
import { LocationMap } from '../components/LocationMap.jsx'
import { SearchBar } from '../components/SearchBar.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { apartments, cities, imageUrl } from '../data/apartments.js'
import { useApp } from '../hooks/useApp.js'
import { calculateStay, formatPrice, todayISO } from '../utils/format.js'
import { matchesSearchIntent, parseSearchIntent, updateSearchParam } from '../utils/search.js'

export function HomePage() {
  const [prompt, setPrompt] = useState('')
  const navigate = useNavigate()
  const featured = apartments.filter((apartment) => apartment.featured).slice(0, 4)
  const searchAI = (event) => {
    event.preventDefault()
    navigate(`/discover?query=${encodeURIComponent(prompt)}`)
  }

  return (
    <main>
      <section className="hero-section">
        <div className="hero-photo" role="img" aria-label="Bright, thoughtfully designed apartment interior" />
        <div className="hero-shade" />
        <div className="container hero-content">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <p className="hero-kicker"><span /> A better kind of stay starts here</p>
            <h1>Find smarter.<br /><em>Stay better.</em></h1>
            <p className="hero-subtitle">A place for your next chapter, carefully found.</p>
            <p className="hero-intro">Discover exceptional apartments across Pakistan—from a weekend away to somewhere that feels like home.</p>
          </motion.div>
          <SearchBar />
          <div className="hero-proof"><span><ShieldCheck size={16} /> Thoughtfully verified homes</span><i /><span>Made for the way you travel</span></div>
        </div>
        <span className="hero-index">01 — 03</span>
      </section>

      <section className="trust-strip">
        <div className="container trust-inner"><span>MADE FOR YOUR NEXT CHAPTER</span><span><strong>500+</strong> curated stays</span><span><strong>12</strong> cities and growing</span><span><strong>4.9</strong> average guest rating</span></div>
      </section>

      <section className="section container featured-section">
        <SectionHeading eyebrow="A thoughtful place to begin" title="Stays worth staying for" copy="Well-loved homes, chosen for their comfort, character and considered details." action={<Link className="text-link" to="/discover">Explore all stays <ArrowRight size={16} /></Link>} />
        <div className="apartment-grid">{featured.map((apartment, index) => <ApartmentCard key={apartment.id} apartment={apartment} index={index} />)}</div>
      </section>

      <section className="section destinations-section">
        <div className="container">
          <SectionHeading eyebrow="Find your kind of city" title="A few places to fall for" copy="Distinctive neighbourhoods. Local favourites. A better way to arrive." action={<Link className="text-link" to="/discover">All destinations <ArrowRight size={16} /></Link>} />
          <div className="destination-grid">
            {cities.map((city, index) => (
              <Link to={`/discover?location=${city.name}`} className={`destination-card destination-${index + 1}`} key={city.name}>
                <img src={imageUrl(city.image, 900)} alt={`${city.name} city`} loading="lazy" />
                <span className="destination-shade" />
                <span className="destination-copy"><small>{city.label}</small><strong>{city.name}</strong><span>Discover stays <ArrowRight size={15} /></span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ai-discovery-section">
        <div className="container ai-discovery-inner">
          <div className="ai-copy"><span className="ai-label"><Sparkles size={15} /> SMARTER DISCOVERY</span><h2>Tell us what feels<br />like <em>your kind of place.</em></h2><p>Describe the stay you’re imagining. Our demo search understands city, budget and must-haves to help you find a closer match.</p>
            <form className="ai-prompt" onSubmit={searchAI}><Sparkles size={18} /><input value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder="A quiet apartment in Islamabad under PKR 20,000…" aria-label="Describe your ideal apartment" /><button className="button button-primary" type="submit" aria-label="Search with description"><ArrowRight size={18} /></button></form>
            <small className="demo-note">Demo experience · Rules-based matching, not an AI model</small>
          </div>
          <div className="ai-image-card"><img src={imageUrl('photo-1600607687939-ce8a6c25118c', 900)} alt="Warm living room with natural materials" loading="lazy" /><div className="match-note"><span><Sparkles size={16} /></span><div><strong>A little more you</strong><small>Thoughtful matches, without the endless scroll</small></div></div></div>
        </div>
      </section>

      <section className="section container categories-section">
        <SectionHeading eyebrow="Stay your way" title="Space for every sort of stay" copy="From a work trip to a fresh start, find a home that fits the moment." />
        <div className="category-grid">
          {[
            ['The quick escape', 'Daily stays', 'A change of scene, for as long as you need.', 'photo-1600607687644-c7171b42498f'],
            ['A little longer', 'Weekly stays', 'Settle in. Find your rhythm. Stay a while.', 'photo-1600210492486-724fe5c67fb0'],
            ['Your own address', 'Monthly living', 'More room to live, with the comforts of home.', 'photo-1600607687920-4e2a09cf159d'],
          ].map(([eyebrow, title, copy, photo]) => <Link className="category-card" to="/discover" key={title}><img src={imageUrl(photo, 700)} alt="" loading="lazy" /><div><small>{eyebrow}</small><strong>{title}</strong><p>{copy}</p><span>Explore stays <ArrowRight size={15} /></span></div></Link>)}
        </div>
      </section>

      <section className="why-section">
        <div className="container why-inner"><div className="why-heading"><p className="eyebrow">The Heaven difference</p><h2>It’s more than<br />a place to stay.</h2><p>Finding somewhere new should feel good from the very first search.</p></div><div className="why-points">
          {[
            ['01', 'Homes with a little more heart', 'Every stay is selected for thoughtful details, dependable essentials and a sense of place.'],
            ['02', 'A clearer way to choose', 'Honest pricing, useful comparisons and the details that actually help you decide.'],
            ['03', 'A better kind of welcome', 'Meet local hosts who care about your stay and the neighbourhood they call home.'],
          ].map(([number, title, copy]) => <article className="why-point" key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div><ArrowRight size={17} /></article>)}
        </div></div>
      </section>

      <section className="section container how-section" id="how-it-works">
        <SectionHeading eyebrow="Simple, from the start" title="The good part starts sooner" copy="A few considered steps between “I’m going” and “I’m here.”" />
        <div className="steps-grid">{[['01', 'Find your fit', 'Search by city, dates and the things that matter to you.'], ['02', 'Choose with confidence', 'Compare your favourites and get to know the home before you book.'], ['03', 'Arrive and settle in', 'Your host will be ready with the details for an easy arrival.']].map(([n, title, copy]) => <div className="step-card" key={n}><span>{n}</span><h3>{title}</h3><p>{copy}</p></div>)}</div>
      </section>

      <section className="testimonial-section"><div className="container testimonial-inner"><span className="eyebrow">A note from our demo guests</span><p className="testimonial-quote">“The whole experience felt considered. Finding a lovely place in a new city was the easiest part of our trip.”</p><div className="testimonial-author"><span className="avatar avatar-photo">S</span><span><strong>Sarah M.</strong><small>Demo testimonial · Lahore stay</small></span><span className="stars"><Star size={15} fill="currentColor" /><Star size={15} fill="currentColor" /><Star size={15} fill="currentColor" /><Star size={15} fill="currentColor" /><Star size={15} fill="currentColor" /></span></div></div></section>

      <section className="host-cta-section"><div className="container host-cta"><div><p className="eyebrow">A good home deserves good guests</p><h2>Have a place<br />you’re proud of?</h2><p>Share your space with people who will appreciate it. Thoughtful hosting starts here.</p><Link className="button button-light" to="/owner">Explore hosting <ArrowRight size={16} /></Link></div><div className="host-cta-photo"><img src={imageUrl('photo-1600566753086-00f18fb6b3ea', 800)} alt="Calm, welcoming apartment interior" loading="lazy" /></div></div></section>
    </main>
  )
}

export function DiscoverPage() {
  const [params, setParams] = useSearchParams()
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [minRating, setMinRating] = useState(0)
  const [sort, setSort] = useState('recommended')
  const location = params.get('location') ?? ''
  const query = params.get('query') ?? ''
  const maxPrice = Number(params.get('maxPrice') ?? 600000)
  const minBeds = Number(params.get('beds') ?? 0)
  const stayType = params.get('stay') ?? 'any'

  const results = useMemo(() => {
    let filtered = apartments.filter((apartment) => {
      const locationMatch = !location || `${apartment.city} ${apartment.area}`.toLowerCase().includes(location.toLowerCase())
        const intent = parseSearchIntent(query)
        const queryMatch = !query || matchesSearchIntent(apartment, intent)
      const bedMatch = apartment.bedrooms >= minBeds
      const priceMatch = apartment.price.monthly <= maxPrice
      const ratingMatch = apartment.rating >= minRating
      const stayMatch = stayType === 'any' || (stayType === 'daily' ? apartment.price.daily <= maxPrice : stayType === 'monthly')
      return locationMatch && queryMatch && bedMatch && priceMatch && ratingMatch && stayMatch
    })
    if (sort === 'price-low') filtered = [...filtered].sort((a, b) => a.price.daily - b.price.daily)
    if (sort === 'price-high') filtered = [...filtered].sort((a, b) => b.price.daily - a.price.daily)
    if (sort === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating)
    return filtered
  }, [location, query, maxPrice, minBeds, minRating, stayType, sort])

  const setFilter = (key, value) => {
    const next = updateSearchParam(window.location.search, key, value)
    setParams(next, { replace: true })
  }
  const clearFilters = () => { setParams({}); setMinRating(0); setSort('recommended') }

  return (
    <main className="page-main">
      <div className="container discover-top"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>Discover stays</span></div><p className="eyebrow">YOUR NEXT CHAPTER</p><div className="discover-title-row"><div><h1>Find a place to <em>feel at home.</em></h1><p>Thoughtful stays, in places worth getting to know.</p></div><span className="discover-context"><MapPin size={16} /> {location || 'Across Pakistan'}</span></div><SearchBar compact /></div>
      <div className="container discover-body">
        <aside className={`filters-panel ${mobileFiltersOpen ? 'filters-open' : ''}`} aria-label="Search filters">
          <div className="filter-heading"><h2><SlidersHorizontal size={17} /> Filters</h2><button className="text-button" onClick={clearFilters} type="button">Clear all</button><button className="filter-close" onClick={() => setMobileFiltersOpen(false)} type="button" aria-label="Close filters"><X size={20} /></button></div>
          <div className="filter-group"><label htmlFor="max-price">Monthly budget</label><div className="range-value">{formatPrice(maxPrice)}</div><input id="max-price" type="range" min="100000" max="600000" step="10000" value={maxPrice} onChange={(event) => setFilter('maxPrice', event.target.value)} /><div className="range-ends"><span>PKR 100k</span><span>PKR 600k+</span></div></div>
          <div className="filter-group"><label htmlFor="bedrooms">Bedrooms</label><select id="bedrooms" value={minBeds} onChange={(event) => setFilter('beds', event.target.value)}><option value="0">Any bedrooms</option><option value="1">1+ bedroom</option><option value="2">2+ bedrooms</option><option value="3">3+ bedrooms</option></select></div>
          <div className="filter-group"><label htmlFor="stay-type">Length of stay</label><select id="stay-type" value={stayType} onChange={(event) => setFilter('stay', event.target.value)}><option value="any">Any duration</option><option value="daily">Daily stays</option><option value="monthly">Monthly stays</option></select></div>
          <div className="filter-group"><span className="filter-label">Guest rating</span>{[4.5, 4.8, 4.9].map((rating) => <button key={rating} className={`rating-filter ${minRating === rating ? 'selected' : ''}`} onClick={() => setMinRating(minRating === rating ? 0 : rating)} type="button"><Star size={14} /> {rating}+ <span>{minRating === rating && <Check size={14} />}</span></button>)}</div>
          <div className="filter-assurance"><ShieldCheck size={17} /><span>Every stay is selected with comfort and care in mind.</span></div>
        </aside>
        {mobileFiltersOpen && <button className="filter-scrim" onClick={() => setMobileFiltersOpen(false)} aria-label="Close filters" type="button" />}
        <section className="results-section">
          <div className="results-toolbar"><div><strong>{results.length} stays</strong><span>{location ? ` in ${location}` : ' to make your own'}</span></div><div className="result-controls"><button className="mobile-filter-toggle" onClick={() => setMobileFiltersOpen(true)} type="button"><SlidersHorizontal size={16} /> Filters</button><label className="sort-control"><ArrowDownWideNarrow size={16} /><span>Sort:</span><select aria-label="Sort results" value={sort} onChange={(event) => setSort(event.target.value)}><option value="recommended">Recommended</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option></select><ChevronDown size={14} /></label></div></div>
          {query && <div className="matching-note"><Sparkles size={16} /><span>Showing rule-based matches for “{query}”</span><button onClick={() => setFilter('query', '')} type="button" aria-label="Clear description search"><X size={15} /></button></div>}
          {results.length ? <div className="apartment-grid results-grid">{results.map((apartment, index) => <ApartmentCard key={apartment.id} apartment={apartment} index={index} />)}</div> : <div className="empty-state"><span><MapPin size={24} /></span><h2>No stays found just yet</h2><p>Try widening your dates, choosing a nearby neighbourhood or relaxing a filter.</p><button className="button button-primary" onClick={clearFilters} type="button">Clear filters</button></div>}
        </section>
      </div>
    </main>
  )
}

export function ListingDetailPage() {
  const { listingId } = useParams()
  const navigate = useNavigate()
  const apartment = apartments.find((item) => item.id === listingId)
  const { wishlist, toggleWishlist, comparison, toggleComparison } = useApp()
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(2)
  const [period, setPeriod] = useState('daily')
  if (!apartment) return <NotFoundInline />
  const stay = calculateStay(checkIn, checkOut, apartment.price)
  const total = stay?.total ?? apartment.price[period]
  const saved = wishlist.includes(apartment.id)

  return (
    <main className="page-main detail-page">
      <div className="container"><div className="breadcrumbs"><Link to="/discover">Discover</Link><span>/</span><span>{apartment.city}</span><span>/</span><span>{apartment.name}</span></div>
        <div className="detail-heading"><div><h1>{apartment.name}</h1><p><MapPin size={15} /> {apartment.area}, {apartment.city}, Pakistan <span>·</span><Star size={15} fill="currentColor" /> {apartment.rating} <span>({apartment.reviews} reviews)</span></p></div><div className="detail-actions"><button className={`detail-action ${saved ? 'selected' : ''}`} type="button" onClick={() => toggleWishlist(apartment.id)}><Heart size={16} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Saved' : 'Save'}</button><button className={`detail-action ${comparison.includes(apartment.id) ? 'selected' : ''}`} type="button" onClick={() => toggleComparison(apartment.id)}><Scale size={16} /> Compare</button></div></div>
        <div className="detail-gallery"><img className="gallery-main" src={imageUrl(apartment.image, 1400)} alt={apartment.name} /><img src={imageUrl('photo-1600210492486-724fe5c67fb0', 800)} alt="Apartment living area" /><img src={imageUrl('photo-1600607687644-c7171b42498f', 800)} alt="Quiet apartment corner" /><span className="gallery-caption"><BadgeCheck size={16} /> Thoughtfully selected home</span></div>
        <div className="detail-layout"><div className="detail-copy">
          <div className="host-summary"><span className="avatar">{apartment.host[0]}</span><div><strong>Hosted by {apartment.host}</strong><small>Thoughtful local host · Hosting for 3 years</small></div><BadgeCheck className="verified-mark" size={20} /></div>
          <div className="detail-specs"><span><BedDouble size={18} /> {apartment.bedrooms} bedrooms</span><span>◷ {apartment.bathrooms} bathrooms</span><span>⌂ {apartment.size.toLocaleString()} sq ft</span><span>♙ Up to {apartment.guests} guests</span></div>
          <div className="detail-description"><h2>A little about this place</h2><p>{apartment.description}</p></div>
          <div className="amenities-section"><h2>Thoughtful essentials</h2><div className="amenities-grid">{apartment.amenities.map((amenity) => <span key={amenity}><Check size={16} /> {amenity}</span>)}</div><button className="text-button" type="button" onClick={(event) => event.currentTarget.textContent = 'All listed essentials shown'}>Show all amenities</button></div>
          <div className="location-section"><h2>In the neighbourhood</h2><p><MapPin size={15} /> {apartment.area} is a welcoming pocket of {apartment.city}.</p><LocationMap position={apartment.coordinates} /><small>Map shows the approximate neighbourhood location.</small></div>
          <div className="review-summary"><div><Star size={19} fill="currentColor" /><strong>{apartment.rating}</strong><span> · {apartment.reviews} guest reviews</span></div><p>Guests love the thoughtful touches, easy arrival and lovely neighbourhood.</p><span className="demo-note">Sample review summary for demonstration</span></div>
        </div>
        <aside className="booking-card">        <div className="booking-price"><strong>{formatPrice(apartment.price[period])}</strong><span> / {period === 'daily' ? 'night' : period === 'weekly' ? 'week' : 'month'}</span></div><div className="booking-rate-toggle" role="group" aria-label="Price period">{['daily', 'weekly', 'monthly'].map((option) => <button className={period === option ? 'selected' : ''} key={option} onClick={() => setPeriod(option)} type="button">{option[0].toUpperCase() + option.slice(1)}</button>)}</div>
          <div className="booking-inputs"><label>CHECK IN<input type="date" min={todayISO()} value={checkIn} onChange={(event) => setCheckIn(event.target.value)} /></label><label>CHECK OUT<input type="date" min={checkIn || todayISO()} value={checkOut} onChange={(event) => setCheckOut(event.target.value)} /></label><label className="guest-select">GUESTS<select value={guests} onChange={(event) => setGuests(Number(event.target.value))}>{Array.from({ length: apartment.guests }, (_, index) => <option value={index + 1} key={index}>{index + 1} guest{index ? 's' : ''}</option>)}</select></label></div>
          {stay && <div className="booking-breakdown"><span>{stay.days} nights × {formatPrice(Math.round(total / stay.days))}</span><strong>{formatPrice(total)}</strong><span>Service fee <strong>{formatPrice(Math.round(total * 0.08))}</strong></span></div>}
          <button className="button button-primary booking-submit" onClick={() => { if (!checkIn || !checkOut || !stay) { document.querySelector('.booking-inputs')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return }; navigate(`/booking/${apartment.id}?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`) }} type="button">{stay ? 'Reserve your stay' : 'Choose your dates'} <ArrowRight size={16} /></button>
          <p className="booking-small"><ShieldCheck size={14} /> Demo booking · No payment is collected</p>
          <div className="price-note"><span>Daily</span><strong>{formatPrice(apartment.price.daily)}</strong><span>Weekly</span><strong>{formatPrice(apartment.price.weekly)}</strong><span>Monthly</span><strong>{formatPrice(apartment.price.monthly)}</strong></div>
        </aside></div>
      </div>
    </main>
  )
}

function NotFoundInline() {
  return <main className="container page-main"><div className="empty-state"><h2>We couldn’t find that stay</h2><Link className="button button-primary" to="/discover">Explore available homes</Link></div></main>
}

export function ComparePage() {
  const { comparison, toggleComparison } = useApp()
  const selected = apartments.filter((apartment) => comparison.includes(apartment.id))
  const rows = [
    ['Nightly rate', (item) => formatPrice(item.price.daily)],
    ['Monthly rate', (item) => formatPrice(item.price.monthly)],
    ['Guest rating', (item) => `★ ${item.rating} · ${item.reviews} reviews`],
    ['Bedrooms', (item) => `${item.bedrooms} bedrooms`],
    ['Bathrooms', (item) => `${item.bathrooms} bathrooms`],
    ['Guests', (item) => `Up to ${item.guests}`],
    ['Size', (item) => `${item.size.toLocaleString()} sq ft`],
    ['Neighbourhood', (item) => `${item.area}, ${item.city}`],
    ['Amenities', (item) => item.amenities.slice(0, 4).join(' · ')],
  ]
  return <main className="page-main container compare-page"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>Compare stays</span></div><p className="eyebrow">A CLEARER WAY TO CHOOSE</p><h1>Find the one that <em>feels right.</em></h1><p className="page-lede">Compare up to three thoughtful stays side by side.</p>
    {selected.length ? <div className="comparison-table-wrap"><table className="comparison-table"><thead><tr><th>At a glance</th>{selected.map((item) => <th key={item.id}><div className="compare-property"><img src={imageUrl(item.image, 480)} alt="" /><button aria-label={`Remove ${item.name} from comparison`} onClick={() => toggleComparison(item.id)} type="button"><X size={15} /></button><strong>{item.name}</strong><span><MapPin size={13} /> {item.area}, {item.city}</span><Link className="text-link" to={`/apartments/${item.id}`}>View this stay <ArrowRight size={14} /></Link></div></th>)}</tr></thead><tbody>{rows.map(([label, render]) => <tr key={label}><th>{label}</th>{selected.map((item) => <td key={item.id}>{render(item)}</td>)}</tr>)}</tbody></table></div> : <div className="empty-state"><span><Scale size={24} /></span><h2>Your comparison starts here</h2><p>Add up to three stays to compare their details, rates and neighbourhoods.</p><Link className="button button-primary" to="/discover">Explore stays</Link></div>}
    {selected.length > 0 && selected.length < 3 && <div className="compare-hint"><Plus size={16} /> Add another stay from <Link to="/discover">your search results</Link> · {3 - selected.length} spot{selected.length === 2 ? '' : 's'} left</div>}
  </main>
}
