import React from 'react'
import { PricingTable } from '@clerk/clerk-react'
 
const Pricing = () => {
  return (
    <div id='pricing' className='max-w-2xl m-auto my-24'>
        <div className='text-center'>
            <h2 className='text-4xl mb-4  font-semibold'>Choose your plan</h2>
            <p className='text-gray-500 max-w-md mx-auto max-sm:text-sm'>Start for free and scale up as you grow.
                Find the perfect plan for your content creation needs.
            </p>
        </div>

        <div className='mt-12 max-sm:mx-8'>
            <PricingTable/>
        </div>
    </div>
  )
}

export default Pricing