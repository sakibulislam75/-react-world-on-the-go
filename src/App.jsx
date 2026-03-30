
import { Suspense } from 'react';
import './App.css'
import Country from './Components/Country/Country';

const info = async () => {
  const res = await fetch('https://openapi.programming-hero.com/api/all');
  return res.json();
}

function App() {
  const information = info();
  return (
    <>
      <Suspense fallback={<h1 style={{ textAlign: 'center',marginTop:'340px' }}>Data Are Loading...</h1>} >
        <Country information={information}></Country>
      </Suspense>
    </>
  )
}

export default App
