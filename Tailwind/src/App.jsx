import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


function App() {
  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">

        {/* Heading */}
        <h1 className="bg-green-500 text-black text-3xl font-bold px-6 py-3 rounded-lg shadow-lg">
          Tailwind test CSS 
        </h1>

        {/* Image */}
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDN_x3qsMAqlbRhBpGwv44hqQphdGCvCQkGD4hTuAww4EhMOVJyT2l55-hj2WMNBfit5ExLhwCdozA9eD-Ae2yCsqtFAoTvzu23yt80uCWrQ&s=10"
          alt="demo"
          className="mt-6 w-64 h-40 object-cover rounded-lg shadow-md"
        />

      </div>
    </>
  );
}


export default App
