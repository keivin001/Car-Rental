import React from 'react'
import  YellowCar from "/img/car-05.png"
import CarJpg  from "/img/car_11.png"


const Hero = ({ theme }) => {
  return (
    <div className=" dark:bg-black dark:text-white duration-300 pt-10">
        <div className="container min-h-[420px]">
            <div className = "grid place-item-center grid-cols-1 sm:grid-cols-2 gap-10 flex ">
                <div className = "order-1 sm:order-2" data-aos = "zoom-in" data-aos-duration = "1500">
                    <img src = {theme === "dark" ?  CarJpg : YellowCar } alt = "car" className = "w-full h-full object-cover
                    drop-down-[2px_20px_6px_rgba(0,0,0,0.50)] 
                    " style={{ borderRadius: '10px', border: '0'  }} />
                </div>
                <div className = "order-2 sm:order-1 space-y-5" data-aos = "fade-left" data-aos-duration = "800">
                    <p className = "text-primary text-3xl font-serif" >Effortless</p>
                    <h1 className = "text-3xl lg:text-3xl font-serif font-semibold">Car Rental</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quae Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quae  Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quae  Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quae </p> 
                    <button className  = "btn bg-primary text-black px-6 py-2 rounded-md shadow hover:bg-primary/80 font-semibold duration-300 mt-3">Get Started</button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Hero