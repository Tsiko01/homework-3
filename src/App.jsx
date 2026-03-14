import './App.css'
import { Fighters } from './data'
import Card from "./components/Card"
import Header from "./components/Header"


function App() {
  return (
    <>
         <Header/>
      <h1>UFC</h1>
      <div className="container">
        {Fighters.map(fighter => (
          <Card key={fighter.id} fighter={fighter} />
        ))}
      </div>
    </>
  )
}

export default App