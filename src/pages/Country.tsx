import { useParams } from 'react-router'

function Country() {
  const params = useParams()

  return (
    <>
      <header>
        <h1>{params.country}</h1>
      </header>

      <main>
        details
      </main>
    </>
  )
}

export default Country
