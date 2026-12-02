import axios from 'axios'
import type { RawCountry, Country } from '../types/country'
import { toCountry } from '../utils/mapping'

const apiUrl = 'https://api.restcountries.com/countries/v5'
const bearerToken = import.meta.env.VITE_API_KEY

export const getAllCountries = async(): Promise<Country[]> => {
  const response = await axios.get<{ data: { objects: RawCountry[] } }>(apiUrl, {
    headers: {
      Authorization: `Bearer ${bearerToken}`
    }
  })

  return response.data.data.objects.map(toCountry)
}

// export const getCountryByName = async(name: string): Promise<Country> => {
//   const response = await axios.get<{ data: { objects: RawCountry[] } }>(
//     `${apiUrl}/names.common?q=${name}`, {
//       headers: {
//         Authorization: `Bearer ${bearerToken}`
//       }
//     }
//   )

//   return toCountry(response.data.data.objects[0])
// }

export const getCountryByCode = async(code: string): Promise<Country> => {
  const response = await axios.get<{ data: { objects: RawCountry[] } }>(
    `${apiUrl}/codes.alpha_3/${code}`, {
      headers: {
        Authorization: `Bearer ${bearerToken}`
      }
    }
  )

  return toCountry(response.data.data.objects[0])
}
