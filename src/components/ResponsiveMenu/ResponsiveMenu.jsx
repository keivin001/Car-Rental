import React from 'react'
import { FaUserCircle } from 'react-icons/fa'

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
  }
]
const ResponsiveMenu = ({ showMenu }) => {
 return (
  <div
    className={`
      fixed top-0 z-50
      bg-white dark:bg-gray-900
      h-screen w-[75%]
      md:hidden
      rounded-r-xl
      shadow-md
      duration-300
      ${showMenu ? "left-0" : "-left-full"}
      flex flex-col justify-between px-8
      pb-6 pt-16
      transition-all duration-300
    `}
  >
    <div className="card">
      <div className="flex items-center justify-start gap-3">
        <FaUserCircle size={30} />

        <div>
          <h1 className="font-bold text-sm">Hello User</h1>
          <h1 className="font-bold text-sm">Premium User</h1>
        </div>
      </div>
      {/* Links */}
      <nav className = "mt-8">
        <ul className = "space-y-2 text-sm font-serif">
     {
         NavLinks.map((data) => (
            <li key={data.id}>
                   <a href={data.link}>{data.name}</a>
            </li>
         ))
     }
        </ul>
      </nav>
    </div>
      {/* footer */}
      <div>
        <hr className= "opacity-sm mb-4 text-primary"/>
        <h1 className= "text-sm font-serif">Made with ❤️ by <a href = "#" className="text-sm">Codelion software</a></h1>
      </div>
  </div>
);
}
export default ResponsiveMenu