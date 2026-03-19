import React, { useState } from 'react';
import Links from './Links';
import { Menu, X } from 'lucide-react';

const navLinks = [
  {
    id: 1,
    name: "Home",
    path: "/"
  },
  {
    id: 2,
    name: "About",
    path: "/about"
  },
  {
    id: 3,
    name: "Services",
    path: "/services"
  },
  {
    id: 4,
    name: "Projects",
    path: "/projects"
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact"
  }
];

const Navbar = () => {
    const links =  navLinks.map(route => <Links key={route.id} route={route}></Links>);
    const [open, setOpen] = useState(false);
        return (
        <nav className='flex justify-between mx-9 mt-4'>
           <span className='flex space-x-3' onClick={() => setOpen(!open)}>
                {
               open ?  <X className='md:hidden'></X> : <Menu className='md:hidden'></Menu>
                }
               <ul className={`md:hidden absolute duration-700 bg-white p-4 ${open ? "top-10": "-top-40"}`}>
                 {links}
               </ul>
               <h2>My Navbar</h2>
           </span>
            
            <ul className='md:flex gap-5 hidden'>
                {
                    links
                }
            </ul>
             <button className='btn'>Sign up</button>
        </nav>
    );
};

export default Navbar;