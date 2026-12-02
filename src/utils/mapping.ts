import type { RawCountry, Country, CountryCard } from '../types/country'

export function toCountry(raw: RawCountry): Country {
  return {
    cca3: raw.codes.alpha_3,
    name: raw.names.common,
    officialName: raw.names.official,
    nativeNames: raw.names.native,
    population: raw.population,
    region: raw.region,
    subRegion: raw.subregion,
    capitals: raw.capitals.map(c => c.name) ?? [],
    tld: raw.tlds[0] ?? null,
    currencies: raw.currencies.map(c => c.name),
    languages: raw.languages.map(l => l.name),
    flag: raw.flag.url_svg,
    borders: raw.borders ?? []
  }
}

export function toCountryCard(country: Country): CountryCard {
  return {
    cca3: country.cca3,
    name: country.name,
    population: country.population,
    region: country.region,
    capitals: country.capitals ?? [],
    flag: country.flag
  }
}
