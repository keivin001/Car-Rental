import React from 'react'
import CarPng from "/img/car_11.png"

const About = () => {
  return (
    <div className='dark:bg-white bg-slate-100 dark:text-black duration-300 py-10 sm:min-h-[600px] sm:place-item-center'>
        <div className='container'>
            <div className='grid grid-cols-1 sm:grid-cols-2 place-items-center gap-10'>
                <div data-aos = "slide-right" data-aos-duration = "1500" >
                    <img src = { CarPng }  alter="" className="sm:scale-105 sm:-translate-x-11 max-h-[300px] drop-down-[]" />
                </div>
                <div className='space-y-5 ms:p-16 pb-6' data-aos = "fade-left" data-aos-duration = "800">
                    <div>
                        <h1 className="text-3xl sm:text-4xl font-bold font-serif" data-aos="fade-up">About us</h1>
                        <p className="text-lg sm:text-xl mt-3" data-aos="fade-up">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quae Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quae  Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quae  Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quae </p>
                        <button className="button-outline" data-aos="fade-up">Get Started</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default About