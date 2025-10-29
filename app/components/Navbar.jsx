import React from 'react'

import logo from '../../public/fabIcon.png'
import Container from './container'
import Image from 'next/image'
import Link from 'next/link'
import { IoIosSearch } from "react-icons/io";
import { FaRegCircleUser } from "react-icons/fa6";
import { BsCart } from "react-icons/bs";



const Navbar = () => {
  return (
    <>

    <nav id='navbar'>
        <Container className='flex gap-[675px] items-center py-9' >



            <div className='flex gap-8 items-center'>


{/* ---------------- main-logo */}

<Link className='w-[150px]' href={'/'} >

            <Image  src={logo} alt='main-logo' />
</Link>



            {/* --------------- nav-items */}

            <div>
                <ul className='flex gap-[42px] items-center'>
                    <li><Link href={'/'} className='text-[13px] font-normal font-main text-black' >Home</Link></li>
                    <li className='w-[73px]'><Link href={'/'} className=' text-[13px] font-normal font-main text-black' >New Arrivals</Link></li>
                    <li><Link href={'/'} className='text-[13px] font-normal font-main text-black' >Sales</Link></li>
                    <li><Link href={'/'} className='text-[13px] font-normal font-main text-black' >Journel</Link></li>
                </ul>
            </div>



            </div>

            {/* ------------ icons */}

            <div className='flex items-center gap-5'>
                <button> <IoIosSearch  className='text-[14px]'  /></button>
                <Link href={'/'} > <FaRegCircleUser  className='text-[14px]'  /></Link>
                <button > <BsCart  className='text-[14px]'  /></button>
            </div>






        </Container>

    </nav>
    
    
    
    
    
    
    
    
    </>
  )
}

export default Navbar