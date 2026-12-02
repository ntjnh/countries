import type { CountryCard } from '../../types/country'
import Card from './Card'

export const List: React.FC<{
  countries: CountryCard[]
}> = ({ countries }) => {
  return (
    <div className="country-list">
      {countries.map(({ cca3, name, population, region, capitals, flag }) => (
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
