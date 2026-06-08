import { useEffect, useState } from 'react'
import './App.css'

function App() {
  
  const [messageFromAPI, setMessageFromAPI] = useState<string>('');

  useEffect(() => {
    fetch('/api/HelloWorld')
      .then((response) => response.json())
      .then((data) => setMessageFromAPI(data.message));
  }, []);


  return (
    <>
      <h1>{messageFromAPI}</h1>
    </>
  )
}

export default App
