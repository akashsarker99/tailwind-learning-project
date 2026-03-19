import { Suspense } from 'react';
import './App.css'
import Navbar from './components/navbar/Navbar'
import PricingOption from './components/PricingOption'


const pricingPromise = fetch('gympricing.json').then(res => res.json());
function App() {
  return (
    <>
      <header>
          <Navbar></Navbar>
      </header>
      <main>
        <h2 className='text-4xl font-bold mt-3 text-center mb-4'>Get Our Membership</h2>
        <Suspense>
            <PricingOption pricingPromise = {pricingPromise}></PricingOption>
        </Suspense>
      </main>
      
    
    </>
  )
}

export default App
