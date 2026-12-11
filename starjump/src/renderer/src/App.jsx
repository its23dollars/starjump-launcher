import {useState} from 'react'
import './assets/app.css';
import Card from './components/card';


function App() {
  const ipcHandle = () => window.electron.ipcRenderer.send('ping')

  const [cards, setCards] = useState(
    [
      {title:"Welcome to Starjump!", subtitle:"To get started, click '+'"},
      {title:"To delete a card:", subtitle:"Hold backspace and click a card"}
    ])
  
  return (
    <>
      <div className='logo-wrapper'>
        <h1 className="logo">Starjump</h1>
      </div>

      <div className="logo-app-seperator"></div>

      <div  className="card-container">
        {cards.map((card)=>{
          return <Card title={card.title || ""} subtitle={card.subtitle || ""}></Card>
        })}

      </div>

    </>
  )
}

export default App
