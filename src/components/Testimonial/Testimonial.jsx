import React from 'react'
import image from '/img/car-04.jpg'
import image2 from '/img/car-03.jpg'
import image3 from '/img/car-02.png'
import image4 from '/img/car-01.jpg'


const testimonialData = [
    {
        name: "Satya",
        image: image,
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
        aosDelay: "0",
    },
      {
        name: "Toyota",
        image: image2,
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
        aosDelay: "300",
    },
      {
        name: "Dilshad",
        image: image3,
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
        aosDelay: "1000",
    },
    {
        name: "Alex",
        image: image4,
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
        aosDelay: "1300",
    }
]
const Testimonial = () => {
  return  (
    <div className = "dark:bg-black dark:text-white py-14 sm:pb-24">
        <div className = "container">
            {/* Header  */}
            <div className = 'space-y-4 pb-12'>
                <p data-aos = "fade-up" className ="text-3xl font-semibold text-center sm:text-4xl font-serif">What Our Clients Say About Us.</p>
                <p data-aos="fade-up" className = "text-center sm:px-44">lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.</p>
            </div>
            {/* card section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 dark:text-white ">
                {
                    testimonialData.map((data) => (
                  <div key = {data.name} data-aos="fade-up" data-aos-delay={data.aosDelay} className="card  group space-y-3 sm:space-y-6 p-4 bg-gray-100 dark:bg-white/20 sm:py-12 duration-300 rounded-lg">
                        <div className="flex items-center mb-4">
                            <img src={data.image} alt={data.name} className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-primary" />
                            <h3 className="text-xl font-semibold">{data.name}</h3>
                        </div>
                        <div className  = "text-sm">⭐⭐⭐⭐</div>
                        <p className="text-gray-600 dark:text-gray-300">{data.description}</p>
                    </div>
                    ))
                }
            </div>
        </div>

    </div>
  )
  
}

export default Testimonial