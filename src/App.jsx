
import './App.css'
import Counter from './components/Counter/Counter'
import Todos from './components/Todos/Todos'

function App() {


  return (
    <>
      <div>
        <h2 style={{textAlign:'center', fontSize:'40px'}}>React Hooks</h2>
        <div>
          <Counter></Counter>
        </div>
        <div>
          <Todos></Todos>
        </div>
      </div>
    </>
  )
}

export default App
