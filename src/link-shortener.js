const endpoint = 'https://is.gd/create.php'

export async function shortenLink(url, alias) {
  const request = new URL(endpoint)
  request.searchParams.set('format', 'json')
  request.searchParams.set('url', url)
  if (alias) request.searchParams.set('shorturl', alias)

  let result
  try {
    const response = await fetch(request, { signal: AbortSignal.timeout(12_000) })
    result = await response.json()
  } catch {
    throw new Error('The shortening service is unavailable. Try again in a moment.')
  }

  if (typeof result.shorturl === 'string' && result.shorturl.startsWith('https://is.gd/')) {
    return result.shorturl
  }

  throw new Error(result.errormessage || 'Could not shorten the link. Try again.')
}
