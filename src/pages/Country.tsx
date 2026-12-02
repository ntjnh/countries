import { useParams } from 'react-router'
import { useCountry } from '../hooks/useCountries'

function Country() {
  const params = useParams()
  const country = useCountry(params.country ? params.country : 'gbr')

  return (
    <div className="container">
      <div className="back">
        <button onClick={() => window.history.back()}>Back</button>
      </div>

      <div className="country">
        <div className="country-col-l">
          {country?.flag && <img src={country.flag} alt={country.name} />}
        </div>

        <div className="country-col-r">
          <div>
            <h1 className="country-name">{country?.name}</h1>

            <dl className="country-stats">
              <div>
                <dt>Official name:</dt>
                <dd>{country?.officialName}</dd>
              </div>
              <div>
                <dt>Population:</dt>
                <dd><data value={country?.population}>{country?.population}</data></dd>
              </div>
              <div>
                <dt>Region:</dt>
                <dd>{country?.region}</dd>
              </div>
              <div>
                <dt>Sub Region:</dt>
                <dd>{country?.subRegion}</dd>
              </div>
              <div>
                <dt>Capital:</dt>
                <dd>{country?.capitals}</dd> {/* loop */}
              </div>
              <div>
                <dt>Top Level Domain:</dt>
                <dd><code>{country?.tld}</code></dd>
              </div>
              <div>
                <dt>Currencies:</dt>
                <dd>{country?.currencies}</dd> {/* loop */}
              </div>
              <div>
                <dt>Languages:</dt>
                <dd>{country?.languages.join(', ')}</dd> {/* loop */}
              </div>
            </dl>

            {country?.borders && (
              <div className="country-borders">
                <h2>Border Countries:</h2>
                <ul>
                  {country.borders.map(border => <li key={border}>{border}</li>)}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Country
