import type { Country, CountryCard } from '../../types/country'
import { toCountryCard } from '../../utils/mapping'
import Card from './Card'

export const List: React.FC<{ countries: Country[] }> = ({ countries }) => {
  const countriesList: CountryCard[] = countries.map(toCountryCard)

  return (
    <div>
      {countriesList.map(({ cca3, name, population, region, capitals, flag }) => (
        <Card
            key={`country-${cca3}`}
            cca3={cca3}
            name={name}
            population={population}
            region={region}
            capitals={capitals}
            flag={flag} 
          />
      ))}
    </div>
  )
}
