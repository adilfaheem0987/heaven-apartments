export async function getHealth() {
  const response = await fetch('/api/health')

  if (!response.ok) {
    throw new Error(`Health check failed with HTTP ${response.status}`)
  }

  const result = await response.json()

  if (result.status !== 'ok') {
    throw new Error('Health check returned an unexpected status')
  }

  return result
}
