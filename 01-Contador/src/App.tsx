import { useState} from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const operaciones = (operacion:string) =>{
    if(operacion === "sumar"){
      setCount(count + 1)
    }else if(operacion === "restar"){
      setCount(count - 1)
    }else if(operacion === "reiniciar"){
      setCount(0)
    }
  }

  
  const Sumar = () =>{
    setCount(count + 1)
  }

  const Restar = () =>{
    setCount(count - 1)
  }

  const Reiniciar = () =>{
    setCount(0)
  }

  return (
    <>
      <div className="card">

        <button onClick={() => Sumar()}>
          Sumar
        </button>

        <button onClick={()=> setCount(count - 1)}>
          Restar
        </button>

        <button onClick={() => operaciones("reiniciar")}>
          Reiniciar
        </button>

        <p>
          {count}
        </p>
      </div>
    </>
  )
}

export default App
