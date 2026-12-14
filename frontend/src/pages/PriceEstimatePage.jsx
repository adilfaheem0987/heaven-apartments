import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Info, SlidersHorizontal } from 'lucide-react'
import { apartments } from '../data/apartments.js'
import { formatPrice } from '../utils/format.js'

export function PriceEstimatePage() {
  const [city,setCity]=useState('Lahore')
  const [bedrooms,setBedrooms]=useState('2')
  const [size,setSize]=useState('1200')
  const estimate=useMemo(()=>{
    const comparable=apartments.filter((item)=>item.city===city&&item.bedrooms===Number(bedrooms))
    const pool=comparable.length?comparable:apartments.filter((item)=>item.bedrooms===Number(bedrooms))
    const average=pool.reduce((total,item)=>total+item.price.monthly,0)/pool.length
    const sizeFactor=Math.max(.75,Math.min(1.35,Number(size)/1200))
    return Math.round((average*sizeFactor)/5000)*5000
  },[city,bedrooms,size])

  return <main className="page-main container estimate-page"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>Rental estimate</span></div><p className="eyebrow">A USEFUL PLACE TO START</p><h1>Get a feel for the <em>monthly rate.</em></h1><p className="estimate-intro">Explore an indicative estimate based on similar demo listings. This is not a valuation or a predictive model.</p><div className="estimate-layout"><form className="estimate-form" onSubmit={(event)=>event.preventDefault()}><h2><SlidersHorizontal size={17}/> Tell us a little about the home</h2><label>City<select value={city} onChange={(event)=>setCity(event.target.value)}><option>Lahore</option><option>Islamabad</option><option>Karachi</option></select></label><label>Bedrooms<select value={bedrooms} onChange={(event)=>setBedrooms(event.target.value)}><option value="1">1 bedroom</option><option value="2">2 bedrooms</option><option value="3">3 bedrooms</option></select></label><label>Approximate area<input type="number" min="350" max="5000" step="50" value={size} onChange={(event)=>setSize(event.target.value)}/><small>Square feet</small></label><div className="estimate-disclaimer"><Info size={16}/><span>Based on the average monthly rates of comparable illustrative listings on Heaven.</span></div></form><section className="estimate-result"><span className="eyebrow">INDICATIVE MONTHLY RANGE</span><strong>{formatPrice(Math.round(estimate*.9/5000)*5000)} — {formatPrice(Math.round(estimate*1.1/5000)*5000)}</strong><p>Estimated midpoint: <b>{formatPrice(estimate)} / month</b></p><span className="demo-note">Rules-based estimate from {apartments.length} sample homes · Not an AI model</span><Link className="button button-primary" to={`/discover?location=${city}`}>See homes in {city} <ArrowRight size={15}/></Link></section></div></main>
}
