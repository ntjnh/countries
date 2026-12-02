import { NavLink } from 'react-router'
import type { CountryCard } from '../../types/country'

export default function Card({
  cca3,
  name,
  population,
  region,
  capitals,
  flag
}: Readonly<CountryCard>) {
  return (
    <article id={`country-${cca3}`} className="country-card">
      {flag && <img src={flag} alt={name} />}
      <h2>
        <NavLink to={`/country/${cca3}`}>
          {name}
        </NavLink>
      </h2>
      <p>{population}</p>
      <p>{region}</p>
      <p>{capitals.join(', ')}</p>
    </article>
  )
}
