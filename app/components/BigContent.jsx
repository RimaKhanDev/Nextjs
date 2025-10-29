import React from 'react'
import Container from './container'
import bigImg from '../../public/bigImg.png'
import bigImg2 from '../../public/bigImg2.png'
import Image from 'next/image'
import Link from 'next/link'

const BigContent = () => {
  return (
    <>
    
    
    
    <section>
        <Container >
            <div className='flex justify-center gap-10 margin-top-[32px]'>

                
                <Image width={658} height={719} src={bigImg} alt='big-Img' />
       

                <Image width={658} height={719} src={bigImg2} alt='big-Img' />

            </div>
        </Container>
    </section>
    
    
    
    
    
    
    </>
  )
}

export default BigContent