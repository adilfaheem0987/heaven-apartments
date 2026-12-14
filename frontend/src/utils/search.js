const searchableCities = ['lahore', 'islamabad', 'karachi']
const ignoredWords = new Set([
  'a', 'an', 'and', 'at', 'for', 'in', 'is', 'me', 'my', 'of', 'or', 'place',
  'stay', 'the', 'to', 'with', 'under', 'below', 'less', 'than', 'around',
  'quiet', 'near', 'want', 'looking', 'bed', 'beds', 'bedroom', 'bedrooms',
])

export function updateSearchParam(search, key, value) {
  const next = new URLSearchParams(search)
  if (!value || value === 'any') next.delete(key)
  else next.set(key, value)
  return next
}

export function parseSearchIntent(query) {
  const normalized = query.toLowerCase()
  const city = searchableCities.find((name) => normalized.includes(name)) ?? ''
  const budgetMatch = normalized.match(/(?:under|below|less than|around)\s*(?:pkr|rs\.?)?\s*([\d,]+)/)
  const budget = budgetMatch ? Number(budgetMatch[1].replaceAll(',', '')) : null
  const bedroomMatch = normalized.match(/(\d+)\s*(?:bed(?:room)?s?)/)
  const terms = normalized
    .replace(/(?:pkr|rs\.?)?\s*[\d,]+/g, ' ')
    .match(/[a-z]+/g) ?? []
  const keywords = [...new Set(terms.filter((term) => term.length > 2 && !ignoredWords.has(term) && !searchableCities.includes(term)))]

  return {
    city,
    budget: Number.isFinite(budget) ? budget : null,
    minBedrooms: bedroomMatch ? Number(bedroomMatch[1]) : null,
    keywords,
  }
}

export function matchesSearchIntent(apartment, intent) {
  if (intent.city && apartment.city.toLowerCase() !== intent.city) return false
  if (intent.budget && apartment.price.daily > intent.budget) return false
  if (intent.minBedrooms && apartment.bedrooms < intent.minBedrooms) return false
  if (!intent.keywords.length) return true

  const apartmentText = [
    apartment.name,
    apartment.city,
    apartment.area,
    apartment.description,
    apartment.amenities.join(' '),
  ].join(' ').toLowerCase()

  return intent.keywords.some((keyword) => apartmentText.includes(keyword))
}
