import React from 'react'

const Contact = () => {
  return (
    <div className = "dark:bg-black dark:text-white py-14">
        <div className ="container">
            <div className=  " grid grid-cols-1 sm:grid-cols-3 gap-6 bg-gray-800 py-8 px-6 rounded-md" >
                <div className = 'col-span-2 space-y-3'>
                    <h1 className = 'text-4xl sm:text-5xl font-semibold text-white'> {" "}Let's Collaborate  on your upcomming  car rental ventual</h1>
                    <p className="text-gray-400 ">lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.</p>
                </div>
                <div className = "flex place-items-center">
                    <a href = "" className="inline-block font-semibold py-1 px-6 bg-primary text-white rounded-lg tracking-wider uppercase hover:bg-primary/80 duration-300">Contact</a>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Contact