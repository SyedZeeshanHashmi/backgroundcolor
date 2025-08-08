import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [color, setColor] = useState("black");
  return (
    
    <div className='fixed flex-auto duration-300 ' style={{backgroundColor:color}}>
      <div className=' fixed flex flex-wrap justify-center bottom-20 inset-x-0 px-2'>
        <div className='flex flex-wrap justify-center gap-30 shadow-lg bg-black px-9 py-9 rounded-full '>
          <button onClick={()=>setColor('red')}
           className="outline-none px-10 py-12 rounded-full text-white shadow-lg gap-70" style={{backgroundColor:'red'}}>Red</button>
           <br />

           <button onClick={()=>setColor('orange')}
           className="outline-none px-10 py-12 rounded-full text-white shadow-lg " style={{backgroundColor:'orange'}}>orange</button>
           <br />

           <button onClick={()=>setColor('green')}
           className="outline-none px-10 py-12 rounded-full text-white shadow-lg " style={{backgroundColor:'green'}}>green</button>
           <br />
        </div>
      </div>
    </div>
    
  )
}

export default App
