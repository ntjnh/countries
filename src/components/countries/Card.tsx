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
      <h2>{name}</h2>
      <p>{population}</p>
      <p>{region}</p>
      <p>{capitals.map(cap => cap)}</p>
      {flag && <img src={flag} alt={name} />}
    </article>
  )
}
