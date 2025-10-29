import React from 'react'
import Container from './container'

import newImg1 from '../../public/Collection banner.png'
import newImg2 from '../../public/Collection banner2.png'
import newImg3 from '../../public/Collection banner3.png'
import Link from 'next/link'
import Image from 'next/image'


const NewProduct = () => {
  return (
    <>
    
    
    
    
    <section>
        <Container >

            <div className='padding-top-[32px]'>
                <h2 className='text-[18px] my-8 font-normal text-black'>Elevate your lifestyle with a more intelligent, superior wardrobe. <br />
Our range is crafted sustainably with longevity in mind.</h2>
            </div>

            <div className='flex items-center justify-center gap-10 margin-top-[48px] margin-bottom-[32px]'>
                <Link href={'/'} ><Image src={newImg1} alt='product-img' /></Link>
                <Link href={'/'} ><Image  src={newImg2} alt='product-img' /></Link>
                <Link href={'/'} ><Image  src={newImg3} alt='product-img' /></Link>
            </div>

        </Container>
    </section>
    
    
    
    
    
    </>
  )
}

export default NewProduct