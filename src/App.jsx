import React from 'react'
import {useSelector, useDispatch} from 'react-redux'
import {increment, decrement} from './state/counterSlice'

import './App.css'

function App() {
  
const count = useSelector((state)=> state.counter.value)
const dispatch = useDispatch(); 
return (
    <>
     
     <p>{count}</p>
     <div>
      <button onClick={()=> dispatch(increment())}>Increment</button>
      <button onClick={()=> dispatch(decrement())}>Decrement</button>
     </div>
    </>
  )
}

export default App
