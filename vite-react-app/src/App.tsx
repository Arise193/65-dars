import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      import {createElement} from 'react';

      function Greeting({name}) {
  return createElement(
      'h1',
      {className: 'greeting' },
      'Hello ',
      createElement('i', null, name),
      '. Welcome!'
      );
}
    </>
  )
}

export default App
