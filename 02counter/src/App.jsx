import { useState } from 'react'
import './App.css'

function App() {
  const [counter, setCounter] = useState(15);

  const addValue = () => {
    console.log("Value Added", Math.random());
    setCounter(counter + 1);
  };

  return (
    <>
      <h1>Hello ji</h1>
      <h2>ji kuch boliye</h2>
      <h2>counter value : {counter}</h2>

      <button onClick={addValue}>
        Add value
      </button>

      <button onClick={() => window.open("https://www.google.com")}>
        Click to Google
      </button>
    </>
  );
}

export default App;


