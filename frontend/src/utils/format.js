export const formatPrice = (amount) =>
  new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(amount)

export const formatDate = (date) =>
  new Intl.DateTimeFormat('en-PK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)

export function calculateStay(startValue, endValue, rate) {
  if (!startValue || !endValue) return null
  const start = new Date(`${startValue}T00:00:00`)
  const end = new Date(`${endValue}T00:00:00`)
  const days = Math.ceil((end - start) / 86400000)
  if (Number.isNaN(days) || days < 1) return null

  const months = Math.floor(days / 30)
  const weeks = Math.floor((days - months * 30) / 7)
  const remainingDays = days - months * 30 - weeks * 7
  const total =
    months * rate.monthly +
    weeks * rate.weekly +
    remainingDays * rate.daily

  return { days, total, months, weeks, remainingDays }
}

export const todayISO = () => new Date().toISOString().slice(0, 10)
