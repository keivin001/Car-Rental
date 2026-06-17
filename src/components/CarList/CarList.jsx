import React from 'react'
import car3 from "/img/car-02.png"
import car4 from "/img/car_11.png"
import car5 from "/img/car-05.png"

const CarListData = [
  {
    name: "BMW UX",
    price: 100,
    image: car3,
    aosDelay: "0",
  },
    {
    name: "KIA UX",
    price: 140,
    image: car4,
    aosDelay: "500",
  },
    {
    name: "BMW UX",
    price: 100,
    image: car5,
    aosDelay: "1000",
  },
]
const CarList = () => {
  return (
    <div className="pb-24 pt-12 bg-white dark:bg-dark dark:text-white">
        <div  className = "container" >
            {/* { heading} */}
            <h1 data-aos="fade-up" className ="text-3xl sm:text-4xl font-semibold font-serif mb-3">list is the list of car's.</h1>
            <p data-aos="fade-up" className="text-sm pb-10">We offer the best prices for our services, ensuring you get the most value for your money</p>
            {/* Car listing cards  */}
            <div>
                <div className= "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-16">
                             {
                              CarListData.map((car) => (
                                <div data-aos = "fade-up" data-aos-delay={car.aosDelay} className = "space-y-3 border-2 border-gray-300 hover:border-primary p-0  rounded-xl relative  group cursor-pointer">
                                  <div data-aos="fade-up" data-aos-delay={car.aosDelay} className="bg-gray-100 dark:bg-dark/50 rounded-lg p-0">
                                  <div className="w-full h-[180px] rounded-xl">
                                    <img src={car.image} alt={car.name} className="w-full h-[160px] object-cover  rounded-t-xl object-container sm:translate-x-0 group-hover:translate-x-5 duration-700" />
                                  </div>
                                  <div className = "space-y-2 p-3">
                                  <h1 className="text-primary font-semibold">{car.name}</h1>
                                  <div className = "flex justify-between item-center text-xl font-semibold">
                                      <p className="text-sm text-gray-600 dark:text-gray-400">Price: ${car.price} per day</p>
                                      <a href = "#" className="text-primary hover:text-blue-500">Details</a>
                                  </div>
                                  </div>
                                  <p className = "text-sm font-semibold absolute top-0 left-3">12Km</p>
                                </div>
                                </div>

                              ))
                             }
                </div>
            </div>
            {/* End of Car list cards */}
              <div className ="grid place-content-center mt-8">
                <button data-aos = "fade-up" className = "button-outline">
                  Get Started
                </button>
              </div>
        </div>
    </div>
  )
}

export default CarList