import React from 'react'
import { FaFacebook, FaInstagram, FaLinkedin, FaLocationArrow, FaMobileAlt } from 'react-icons/fa';

const FooterLinks = [
    {
        title: "Home",
        link: "Home"
    },
    {
        title: "About",
        link: "About"
    },
    {
        title: "Services",
        link: "Services"
    },
    {
        title: "Contact",
        link: "Contact"
    },
]

const Footer = () => {
  return (
    <div className = "bg-gray-100 dark:bg-dark mt-14 rounded-t-3xl">
        <div className = "container py-12">
            <div className= "grid md:grid-cols-3 py-5">
                {/* company Detai""ls */}
                <div className = " px-4">
                    <h1 className = "text-1xl sm:text-2xl font-bold sm:text-left text-justify mb-3 gap-3">Car Rental</h1>
                    <p>lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.</p>
                    <br/>
                    <div className = "flex  items-center justify-start   gap-3">
                        <FaLocationArrow />
                        <p>Naid, Uk</p>
                    </div>
                    <div className = "flex items-center justify-start gap-3">
                        <FaMobileAlt />
                        <p>+(250) 798 561 792</p>
                    </div>
                    {/* Social hands */}
                    <div className ="flex items-center gap-3 mt-6 ">
                        <a href  = "#">
                            <FaInstagram  className = "text-1xl hover:text-primary duration-30  " />
                        </a>
                          <a href  = "#">
                            <FaFacebook  className = "text-1xl hover:text-primary duration-30  " />
                        </a>
                          <a href  = "#">
                            <FaLinkedin  className = "text-1xl hover:text-primary duration-30  " />
                        </a>
                    </div>
                </div>
                {/* NavLinks */}
                <div className= 'grid grid-cols-2 sm:grid-cols-3 col-span-2 md:pl-10'>
                    {/* first cols */}
                    <div>
                        <div>
                            <h1 className= "text-xl sm:text-1xl font-bold sm:text-left text-justify mb-3">Important Links</h1>
                            <ul className = "flex flex-col gap-0">
                                {
                                    FooterLinks.map((data) => {
                                        return (
                                            <li key = {data.title} className = "cursor-pointer hover:text-primary duration-300">
                                                <span className = "pr-2">&#11162;</span>
                                                <a>{data.link}</a>
                                            </li>

                                        )
                                    })
                                }
                            </ul>
                        </div>
                    </div>
                     {/* second cols */}
                    <div>
                        <div>
                            <h1 className= "text-xl sm:text-1xl font-bold sm:text-left text-justify mb-3">Important Links</h1>
                            <ul className = "flex flex-col gap-0">
                                {
                                    FooterLinks.map((data) => {
                                        return (
                                            <li key = {data.title} className = "cursor-pointer hover:text-primary duration-300">
                                                <span className = "pr-2">&#11162;</span>
                                                <a>{data.link}</a>
                                            </li>

                                        )
                                    })
                                }
                            </ul>
                        </div>
                    </div>
                    {/*  */}
                     {/* first cols */}
                    <div>
                        <div>
                            <h1 className= "text-xl sm:text-1xl font-bold sm:text-left text-justify mb-3">Important Links</h1>
                            <ul className = "flex flex-col gap-0">
                                {
                                    FooterLinks.map((data) => {
                                        return (
                                            <li key = {data.title} className = "cursor-pointer hover:text-primary duration-300">
                                                <span className = "pr-2">&#11162;</span>
                                                <a>{data.link}</a>
                                            </li>

                                        )
                                    })
                                }
                            </ul>
                        </div>
                    </div>
                    {/*  */}
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer