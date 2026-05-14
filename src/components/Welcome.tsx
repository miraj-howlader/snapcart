'use client'
import { ArrowRight, Bike, ShoppingBasket } from 'lucide-react'
import {motion} from 'motion/react'

type propType = {
  setStep:(s:number)=>void
}


const Welcome = ({setStep}:propType) => {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen text-center p-6 bg-linear-to-b from-green-100 to-white'>
    <motion.div
    initial={{opacity:0,y:20}}
    animate={{opacity:1,y:0}}
    transition={{duration:0.3, delay:0.2}}
    className='flex  items-center gap-4'
    >
       <ShoppingBasket className='text-green-600 w-10 h-10' />
        <h1 className='text-4xl text-green-600 font-extrabold '> SnapCart</h1>
       
    </motion.div>

    <motion.p
    initial={{opacity:0,y:20}}
    animate={{opacity:1,y:0}}
    transition={{duration:0.3, delay:0.4}}
    className='text-gray-600 mt-4 text-lg max-w-md'
    >
      Welcome to SnapCart! Discover the best deals on your favorite products.
    </motion.p>

    <motion.div
    initial={{opacity:0,y:20}}
    animate={{opacity:1,y:0}}
    transition={{duration:0.3, delay:0.6}}
    className='mt-6 flex items-center gap-6'
    
    >
      <ShoppingBasket className='text-green-600 w-24 h-24 animate-pulse ' />
      <Bike className='text-orange-600 w-24 h-24 animate-pulse' />
    </motion.div>
    <motion.button
    initial={{opacity:0,y:20}}
    animate={{opacity:1,y:0}}
    transition={{duration:0.3, delay:0.8}}
    className='mt-8 flex items-center gap-2 px-6 py-3 cursor-pointer bg-green-600 text-white rounded-lg hover:bg-green-700 transition'
    onClick={()=>setStep(2)}
    >
    Next 
    <ArrowRight/>
    </motion.button>
    </div>
  )
}

export default Welcome