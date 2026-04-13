import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

function Myapp(){
  return (
   <div>
     <h1>My name is Chandan kumar</h1>
   </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Myapp />

  </StrictMode>,
)
