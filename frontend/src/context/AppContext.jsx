import { useMemo, useState } from 'react'
import { AppContext } from './appContext.js'

const readStoredIds = (key) => {
  try {
    const stored = JSON.parse(localStorage.getItem(key) ?? '[]')
    return Array.isArray(stored) ? stored : []
  } catch {
    return []
  }
}

export function AppProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => readStoredIds('heaven-wishlist'))
  const [comparison, setComparison] = useState(() => readStoredIds('heaven-compare'))
  const [demoBookings, setDemoBookings] = useState([])

  const toggleWishlist = (id) => {
    setWishlist((current) => {
      const next = current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
      localStorage.setItem('heaven-wishlist', JSON.stringify(next))
      return next
    })
  }

  const toggleComparison = (id) => {
    setComparison((current) => {
      const next = current.includes(id)
        ? current.filter((item) => item !== id)
        : current.length < 3
          ? [...current, id]
          : current
      localStorage.setItem('heaven-compare', JSON.stringify(next))
      return next
    })
  }

  const value = useMemo(
    () => ({
      wishlist,
      comparison,
      demoBookings,
      toggleWishlist,
      toggleComparison,
      addDemoBooking: (booking) =>
        setDemoBookings((current) => [booking, ...current]),
    }),
    [wishlist, comparison, demoBookings],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
