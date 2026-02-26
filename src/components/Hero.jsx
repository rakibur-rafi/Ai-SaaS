import React from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'

const Hero = () => {
    const navigate = useNavigate()
    
  return (
    <div className='px-4 sm:px-20 xl:px-32 relative flex flex-col w-full
    justify-center bg-[url(/gradientBackground.png)] bg-cover bg-no-repeat min-h-screen'>
        <div className='text-center mb-4'>
          <span className='inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm 
            px-5 py-2 rounded-full text-sm font-medium text-gray-700 shadow-black/10 shadow-md'>
            <span className='relative flex h-2 w-2'>
              <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75'></span>
              <span className='relative inline-flex rounded-full h-2 w-2 bg-primary'></span>
            </span>
            One unified AI platform
          </span>
        </div>
        <div className='text-center mb-6'>
            <h1 className='text-4xl sm:text-5xl md:text-6xl 2xl:text-7xl
              font-semibold mx-auto leading-[1.2]'>
              Create, Write & Design with 
              <span className='text-primary'> AI</span>
              </h1>
            <p className='mt-4 max-w-xs sm:max-w-lg 2xl:max-w-xl m-auto
            max-sm:text-sm text-gray-600'>Transform your content creation with our suite of premium AI tools.
                Write articles, generate images, and enhance your workflow.
            </p>
        </div>

        <div className='flex flex-wrap justify-center gap-4 text-sm max-sm:text-xs'>
            <button onClick={()=> navigate('/ai')} className='bg-primary text-white px-10 py-3 rounded-lg  hover:scale-105 
            active:scale-95 transition cursor-pointer'>Start creating now</button>
           
        </div>
        <div className='flex items-center gap-4 mt-8 mx-auto text-gray-600'>
            <img src={assets.user_group} className='h-8' alt="" /> Trusted by 1k+ people
        </div>
        

    </div>
  )
}

export default Hero