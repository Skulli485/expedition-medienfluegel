export function streamingZiel(karte) {
  const suchparameter = new URLSearchParams({ q: karte.titel }).toString()

  if (karte.sender === 'Netflix') {
    return {
      anbieter: 'Netflix',
      url: `https://www.netflix.com/search?${suchparameter}`,
      hinweis: `Die Suche nach „${karte.titel}“ ist bei Netflix bereits vorbereitet.`
    }
  }

  return {
    anbieter: 'JustWatch',
    url: `https://www.justwatch.com/de/Suche?${suchparameter}`,
    hinweis: `JustWatch sucht nach aktuellen legalen Streamingoptionen für „${karte.titel}“ in Deutschland.`
  }
}
