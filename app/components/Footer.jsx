import React from 'react'
import Container from './container'
import Link from 'next/link'

const Footer = () => {
  return (
    <>
    
    
    
    <footer className='bg-[#F5F4F4] pt-[76px] pb-[80px]'>
        <Container >
            <div className='flex justify-between'>



                <div className='content-side-1'>

                    <h4 className='text-[11px] font-normal text-[#565656]'>CONTACT US</h4>

                    <div className='mt-[20px]'>
                        <ul className='flex flex-col gap-[4px]'>
                            <li><Link href={'/'} className='text-[13px] font-normal text-black'  >+1 (844) 326-6000</Link></li>
                            <li><Link href={'/'}  className='text-[13px] font-normal text-black' >Email Us</Link></li>
                            <li><Link href={'/'}  className='text-[13px] font-normal text-black' >Mon-Fri 9am-3pm PT</Link></li>
                        </ul>

                    </div>

                </div>

                <div className='content-side-2'>

                    <h4 className='text-[11px] font-normal text-[#565656]'>CUSTOMERS</h4>

                    <div className='mt-[20px]'>
                        <ul className='flex flex-col gap-[4px]'>
                            <li><Link href={'/'} className='text-[13px] font-normal text-black'  >Start a Return</Link></li>
                            <li><Link href={'/'}  className='text-[13px] font-normal text-black' >Return Policy</Link></li>
                            <li><Link href={'/'}  className='text-[13px] font-normal text-black' >FAQ</Link></li>
                            <li><Link href={'/'}  className='text-[13px] font-normal text-black' >Catalogs and Mailers</Link></li>
                            <li><Link href={'/'}  className='text-[13px] font-normal text-black' >About Group Gifting</Link></li>
                     
                        </ul>

                    </div>

                </div>


                <div className='content-side-3'>

                    <h4 className='text-[11px] font-normal text-[#565656]'>CONTACT US</h4>

                    <div className='mt-[20px]'>
                        <ul className='flex flex-col gap-[4px]'>
                            <li><Link href={'/'} className='text-[13px] font-normal text-black'  >+1 (844) 326-6000</Link></li>
                            <li><Link href={'/'}  className='text-[13px] font-normal text-black' >Email Us</Link></li>
                            <li><Link href={'/'}  className='text-[13px] font-normal text-black' >Mon-Fri 9am-3pm PT</Link></li>
                        </ul>

                    </div>

                </div>

                <div className='content-side-4'>

                    <h2 className='text-[16px] font-normal text-[#565656]'>Get the latest new from us</h2>

                    <div className='w-[441px] mt-[24px] mb-[5px] border border-[#D3D4D5]'>
                        <input className='w-full py-[12px] px-[14px]' type="text" placeholder='Enter your email address' />
                   
                    </div>
                    <p className='text-[16px] font-normal text-black'>By signing up, you agree to our Privacy Policy and Terms of Service.</p>

                    <button className='w-[111px] bg-black py-[11px] text-[15px] font-normal text-white mt-[18px]'>Subscribe</button>

                </div>


            </div>


        </Container>
    </footer>
    
    
    
    
    
    
    </>
  )
}

export default Footer