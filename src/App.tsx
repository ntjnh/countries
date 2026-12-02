import { useCountries } from './hooks/useCountries'
import './App.css'
import { List } from './components/countries/List'

function App() {
  
  return (
    <div className="container">
      <div className="controls">
        <div>
          <input type="text" placeholder="Search for a country..." />
        </div>

        <div>
          <select>
            <option value="">Filter by Region</option>
            <option value="africa">Africa</option>
            <option value="america">America</option>
            <option value="asia">Asia</option>
            <option value="europe">Europe</option>
            <option value="oceania">Oceania</option>
          </select>
        </div>
      </div> 
      <List countries={useCountries()} />
    </div>
  )
}

export default App
