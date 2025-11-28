import './App.css'
import { useRandom } from './hook/useRandom'
// import { RandomNumbers } from './components/RandomNumbers'

// https://www.random.org/integers/?num=1&min=1&max=500&col=1&base=10&format=plain&rnd=new

function App() {
  const { randomQuery } = useRandom()

  const { data, isFetching, error, isLoading, refetch } = randomQuery
  return (
    <>
      {isFetching ? <h1>Cargando...</h1> : <h1>Numero: {data}</h1>}
      {/* <RandomNumbers /> */}
      <div>{JSON.stringify(error)}</div>

      <button disabled={isLoading} onClick={() => refetch()}>
        Nuevo numero
      </button>
    </>
  )
}

export default App
