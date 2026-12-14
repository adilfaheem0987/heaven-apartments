import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Bot, MapPin, Sparkles } from 'lucide-react'
import { ApartmentCard } from '../components/ApartmentCard.jsx'
import { apartments } from '../data/apartments.js'
import { matchesSearchIntent, parseSearchIntent } from '../utils/search.js'

const suggestions = [
  'A quiet place in Islamabad under PKR 20,000',
  'A 2 bedroom home in Lahore with fast Wi-Fi',
  'A sea-view stay in Karachi',
]

export function AssistantPage() {
  const [prompt, setPrompt] = useState('')
  const [submitted, setSubmitted] = useState('')
  const intent = useMemo(() => parseSearchIntent(submitted), [submitted])
  const results = useMemo(
    () => submitted ? apartments.filter((apartment) => matchesSearchIntent(apartment, intent)) : [],
    [submitted, intent],
  )

  const search = (event) => {
    event.preventDefault()
    if (prompt.trim()) setSubmitted(prompt.trim())
  }

  return (
    <main className="page-main container assistant-page">
      <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>Smart discovery</span></div>
      <div className="assistant-heading"><span className="assistant-icon"><Sparkles size={19}/></span><p className="eyebrow">A MORE NATURAL WAY TO SEARCH</p><h1>Tell us what <em>feels right.</em></h1><p>Share a few details—city, budget or must-haves—and we’ll match them against our demo homes.</p></div>
      <form className="assistant-prompt" onSubmit={search}><label htmlFor="assistant-query">Describe the stay you’re imagining</label><textarea id="assistant-query" rows="3" value={prompt} onChange={(event)=>setPrompt(event.target.value)} placeholder="For example: a quiet 2 bedroom in Islamabad under PKR 25,000, with fast Wi-Fi…" /><div><span><Bot size={15}/> Rules-based demo · No AI model connected</span><button className="button button-primary" type="submit">Find thoughtful matches <ArrowRight size={16}/></button></div></form>
      {!submitted ? <div className="suggestion-block"><span>TRY A SEARCH</span><div>{suggestions.map((suggestion)=><button type="button" key={suggestion} onClick={()=>{setPrompt(suggestion);setSubmitted(suggestion)}}>{suggestion}<ArrowRight size={14}/></button>)}</div></div> : <section className="assistant-results"><div className="assistant-result-heading"><div><p className="eyebrow">YOUR MATCHES</p><h2>{results.length ? `${results.length} places worth a look` : 'Let’s try a different direction'}</h2><p>{intent.city&&<><MapPin size={14}/> {intent.city} · </>}{intent.budget&&<>Under PKR {intent.budget.toLocaleString()} per night · </>}{results.length?'Matched using listing details and amenities.':'Try a city, nightly budget or a different amenity.'}</p></div><Link className="text-link" to={`/discover?query=${encodeURIComponent(submitted)}`}>Open full search <ArrowRight size={14}/></Link></div>{results.length?<div className="apartment-grid results-grid">{results.slice(0,3).map((apartment,index)=><ApartmentCard key={apartment.id} apartment={apartment} index={index}/>)}</div>:<button className="button button-outline" onClick={()=>{setPrompt('');setSubmitted('')}} type="button">Try another search</button>}</section>}
      <div className="assistant-disclaimer"><Sparkles size={16}/><span><strong>Honest by design.</strong> These matches use deterministic filters over illustrative demo listings. No trained AI or personalized user data is involved.</span></div>
    </main>
  )
}
