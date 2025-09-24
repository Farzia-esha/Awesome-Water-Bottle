
import { Suspense } from 'react'
import './App.css'
import Bottles from './components/Bottles/Bottles'

// const bottlesPromise=fetch('./bottles.json') .then(res=>res.json());

// const bottlesPromise2 = fetch('https://raw.githubusercontent.com/Farzia-esha/bottles-data/refs/heads/main/bottles.json') .then(res => res.json());

const bottlesPromise =fetch('bottles.json') .then(res => res.json());

function App() {
  // const bottles=[
  //   { id:1, name:'pink nike bottle',price:250,color:'pink'},
  //   { id:2, name:'pink nike bottle',price:250,color:'pink'},
  //   { id:3, name:'pink nike bottle',price:250,color:'pink'},
  //   { id:4, name:'pink nike bottle',price:250,color:'pink'}
  // ]

  return (
    <>

      <h1>Buy Awesome Water Bottle</h1>
      <Suspense fallback="Bottles are loading...">
        <Bottles bottlesPromise={bottlesPromise}></Bottles>
      </Suspense>


    </>
  )
}

export default App
