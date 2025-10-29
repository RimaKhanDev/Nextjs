import React from 'react'
import Container from './container'

import instra1 from '../../public/instraImg1.png'
import instra2 from '../../public/instraImg2.png'
import Image from 'next/image'


const Instragram = () => {
  return (
    
    
    <>

    <section className='padding-bottom-[32px]'>
        <Container >

              <div className='padding-top-[32px] flex justify-center'>
                <h2 className='text-[18px] my-8 font-normal text-black'>Shop Instagram</h2>
            </div>

            <div className='flex items-center justify-center gap-10 group ' >
                <Image  src={instra1} alt='instra-img' />
                <Image src={instra2} alt='instra_img' />
                <Image src={instra1} alt='instra_img' />
                <Image src={instra2} alt='instra_img' />
                <Image src={instra1} alt='instra_img' />
            </div>



        </Container>
    </section>
    
    
    
    
    
    
    
    </>
  )
}

export default Instragram