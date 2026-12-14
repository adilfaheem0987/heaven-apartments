import { useState } from 'react'
import { CalendarDays, MapPin, Search, Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export function SearchBar({ compact = false }) {
  const navigate = useNavigate()
  const [location, setLocation] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2 guests')

  const submit = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (location.trim()) params.set('location', location.trim())
    if (checkIn) params.set('checkIn', checkIn)
    if (checkOut) params.set('checkOut', checkOut)
    params.set('guests', guests.split(' ')[0])
    navigate(`/discover?${params.toString()}`)
  }

  return (
    <form className={`search-bar ${compact ? 'search-bar-compact' : ''}`} onSubmit={submit}>
      <label className="search-field location-field">
        <MapPin size={19} />
        <span><small>Where</small><input aria-label="Where to?" placeholder="City, neighbourhood" value={location} onChange={(event) => setLocation(event.target.value)} list="city-suggestions" /></span>
        <datalist id="city-suggestions"><option value="Lahore" /><option value="Islamabad" /><option value="Karachi" /></datalist>
      </label>
      <label className="search-field">
        <CalendarDays size={18} />
        <span><small>Check in</small><input aria-label="Check in" type="date" value={checkIn} onChange={(event) => setCheckIn(event.target.value)} /></span>
      </label>
      <label className="search-field">
        <CalendarDays size={18} />
        <span><small>Check out</small><input aria-label="Check out" type="date" min={checkIn || undefined} value={checkOut} onChange={(event) => setCheckOut(event.target.value)} /></span>
      </label>
      <label className="search-field guest-field">
        <Users size={18} />
        <span><small>Guests</small><select aria-label="Guests" value={guests} onChange={(event) => setGuests(event.target.value)}><option>1 guest</option><option>2 guests</option><option>3 guests</option><option>4 guests</option><option>5 guests</option><option>6 guests</option></select></span>
      </label>
      <button className="button button-primary search-submit" type="submit"><Search size={18} /><span>Search stays</span></button>
    </form>
  )
}
