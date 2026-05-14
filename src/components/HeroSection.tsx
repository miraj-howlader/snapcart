'use client'

import { Leaf, Smartphone, Truck, ArrowRight } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Image from 'next/image'

const HeroSection = () => {
  const slides = [
    {
      id: 1,
      icon: (
        <Leaf className='w-14 h-14 sm:w-20 sm:h-20 text-green-400 drop-shadow-xl' />
      ),
      title: 'Fresh Organic Groceries 🍉',
      subtitle:
        'Farm-fresh fruits, vegetables, and daily essentials delivered straight to your doorstep.',
      btnText: 'Shop Now',
      image:
        'https://plus.unsplash.com/premium_photo-1663012860167-220d9d9c8aca?q=80&w=2070&auto=format&fit=crop',
    },
    {
      id: 2,
      icon: (
        <Truck className='w-14 h-14 sm:w-20 sm:h-20 text-yellow-400 drop-shadow-xl' />
      ),
      title: 'Fast & Reliable Delivery 🚚',
      subtitle:
        'Get your groceries delivered quickly with our trusted delivery service.',
      btnText: 'Order Now',
      image:
        'https://images.unsplash.com/photo-1683553170878-049f180627b0?q=80&w=1625&auto=format&fit=crop',
    },
    {
      id: 3,
      icon: (
        <Smartphone className='w-14 h-14 sm:w-20 sm:h-20 text-blue-400 drop-shadow-xl' />
      ),
      title: 'Shop Anytime, Anywhere 📱',
      subtitle:
        'Enjoy a seamless online grocery shopping experience from any device.',
      btnText: 'Get Started',
      image:
        'https://plus.unsplash.com/premium_photo-1682089101210-b38e5905a11b?q=80&w=2070&auto=format&fit=crop',
    },
  ]

  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <section className='relative w-[95%] mx-auto mt-28 h-[85vh] rounded-[40px] overflow-hidden shadow-2xl'>
      {/* Background Slider */}
      <AnimatePresence mode='wait'>
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className='absolute inset-0'
        >
          <Image
            src={slides[current].image}
            alt='hero-banner'
            fill
            priority
            className='object-cover'
          />

          {/* Overlay */}
          <div className='absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30' />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className='relative z-10 flex items-center h-full px-6 sm:px-12 lg:px-20'>
        <motion.div
          key={current + '-content'}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className='max-w-3xl text-white'
        >
          {/* Badge */}
          <div className='inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6'>
            <span className='w-2 h-2 rounded-full bg-green-400 animate-pulse' />
            <p className='text-sm font-medium tracking-wide'>
              100% Fresh & Organic
            </p>
          </div>

          {/* Icon */}
          <motion.div
            initial={{ rotate: -10, scale: 0.8 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ duration: 0.5 }}
            className='mb-6'
          >
            {slides[current].icon}
          </motion.div>

          {/* Heading */}
          <h1 className='text-4xl sm:text-5xl lg:text-7xl font-black leading-tight mb-6'>
            {slides[current].title}
          </h1>

          {/* Subtitle */}
          <p className='text-gray-200 text-lg sm:text-xl leading-relaxed max-w-2xl mb-8'>
            {slides[current].subtitle}
          </p>

          {/* Buttons */}
          <div className='flex flex-wrap items-center gap-4'>
            <button className='group px-8 py-4 bg-green-500 hover:bg-green-600 transition-all duration-300 rounded-full text-white font-semibold shadow-xl flex items-center gap-2'>
              {slides[current].btnText}
              <ArrowRight className='w-5 h-5 group-hover:translate-x-1 transition-transform' />
            </button>

            <button className='px-8 py-4 rounded-full border border-white/30 bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all duration-300 font-semibold'>
              Explore Products
            </button>
          </div>
        </motion.div>
      </div>

      {/* Slider Indicators */}
      <div className='absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20'>
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`transition-all duration-300 rounded-full ${
              current === index
                ? 'w-10 h-3 bg-white'
                : 'w-3 h-3 bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  )
}

export default HeroSection