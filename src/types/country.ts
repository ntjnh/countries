export type RawCountry = {
  codes: {
    alpha_3: string
  }
  names: {
    common: string
    official: string
    native: Record<string, { common: string; official: string }>
  }
  population: number
  region: string
  subregion: string
  capitals: string[]
  tlds: string[]
  currencies: {
    name: string
    code: string
  }[]
  languages: {
    name: string
    iso639_1: string
  }[]
  flag: {
    url_svg: string | null
  }
  borders: string[] | null
}

export type Country = {
  cca3: string
  name: string
  officialName: string
  nativeNames: Record<string, { common: string; official: string }>
  population: number
  region: string
  subRegion: string
  capitals: string[]
  tld: string | null
  currencies: string[]
  languages: string[]
  flag: string | null
  borders: string[]
}

export type CountryCard = {
  cca3: string
  name: string
  population: number
  region: string
  capitals: string[]
  flag: string | null
}
