import { useEffect, useState } from 'react'
import './App.css'

// https://www.random.org/integers/?num=1&min=1&max=500&col=1&base=10&format=plain&rnd=new

function App() {
  const [number, setnumber] = useState(0)
  const [isLoading, setisLoading] = useState(true)
  const [refresh, setrefresh] = useState(0)
  const [error, setError] = useState('')
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setisLoading(true)
    fetch(
      'https://www.random.org/integers/?num=1&min=1&max=500&col=1&base=10&format=plain&rnd=new'
    )
      .then((res) => res.json())
      .then((data) => {
        setnumber(data)
      })
      .catch((error) => setError(error))
      .finally(() => setisLoading(false))
  }, [refresh])

  return (
    <>
      {isLoading ? <h1>Cargando...</h1> : <h1>Numero: {number}</h1>}

      <button disabled={isLoading} onClick={() => setrefresh(refresh + 1)}>
        Nuevo numero
      </button>
    </>
  )
}

export default App
