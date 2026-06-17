import React, { useState } from 'react'
import { BiSolidMoon, BiSolidSun } from "react-icons/bi";
import ResponsiveMenu from '../ResponsiveMenu/ResponsiveMenu';
import { HiMenuAlt1, HiMenuAlt3 } from 'react-icons/hi';
import { MdClose } from 'react-icons/md';

const NavLinks = [
    {
        id: "1",
        name: "Home",
        link: "/#Home",
    },
        {
        id: "2",
        name: "CARS",
        link: "/#cars",
    },
          {
        id: "3",
        name: "About",
        link: "/#about",
    },
        {
        id: "4",
        name: "Service",
        link: "/#Service",
    },
        {
        id: "5",
        name: "Contact",
        link: "/#Contact",
    },
]
const Navbar = ({theme, setTheme}) => {
    const [showMenu, setShowMenu] = React.useState(false);

    const togglemenu = () => {
        setShowMenu(!showMenu);

    }



return <nav className="fixed top-0 left-0 w-full shadow-md bg-white dark:bg-dark dark:text-white duration-300 z-50 ">
    {/* fixed top-0 left-0 w-full shadow-md bg-white dark:bg-dark  dark:text-white duration-300 relative z-50 */}
   <div className="container py-3 md:py-0">

     <div className="flex justify-between items-center">
        <div>
            <h1 className="text-1xl font-bold font-serif">Car Rental</h1>
        </div>

        <div className="hidden md:block">
            <ul className="flex items-center gap-8">
                {NavLinks.map((data) => (
                    <li className="py-2"><a className=" py-2 hover:text-primary  hover:border-b-2 hover:border-b-primary transition-colors duration-500 text-sm font-medium" href={data.link}>{data.name}</a></li>
                ))}
                {/* <li><a className="inline-block py-4 font-serif text-1xl" href="#">Contact</a></li> */}
                {/* <li><a className="inline-block py-4 font-serif text-1xl" href="#">Home</a></li> */}
                 {/* Dark mode icons */}
        <div >
            { theme === "dark" ? (<BiSolidSun onClick={() => setTheme("light")}   className="text-2xl" />) : (<BiSolidMoon onClick={() => setTheme("dark")} className="text-2xl" />)}
        </div>
            </ul>
            
        </div>
        <div className =" flex items-center gap-4 md:hidden">
        {/* Dark mode icons */}
        <div >
            { theme === "dark" ? (<BiSolidSun onClick={() => setTheme("light")}   className="text-2xl" />) : (<BiSolidMoon onClick={() => setTheme("dark")} className="text-2xl" />)}
        </div>
        {/* Mobile menu icon */}
        {  showMenu?(
                <HiMenuAlt1  onClick={ togglemenu}
                size = {30}
                className = "cursor-pointer transitioni-all" />
            ) : (
                <HiMenuAlt3 onClick={ togglemenu}
                size = {30}
                className = "cursor-pointer transitioni-all" />
            )  }
    </div>
</div>
   </div>
   <ResponsiveMenu  showMenu = {showMenu}   />
</nav>
}

export default Navbar