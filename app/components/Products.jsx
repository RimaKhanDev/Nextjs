import React from 'react'
import Container from './container'
import Image from 'next/image'
import productImg from '../../public/productImg.png'

const Products = () => {
  return (
    <>
    
    
    <section>
        <Container className='' >
           <div className='pt-[32px]'>
                <h2 className='text-[18px] my-8 font-normal text-black'>What to Wear Now</h2>
            </div>

            <div className='flex items-center gap-10'>



            <div className='w-[251px] h-[348px] group relative'>
                <div className=' absolute top-[140px] right-3 opacity-0 group-hover:opacity-100  text-[20px] '>+</div>
                <Image width={251} height={279} className='bg-gray-400'  src={productImg} alt='product-img' />
                <h2 className='text-[13px] mt-[13px] font-normal text-black'> Classic Easy Zipper Tote</h2>
                <h3 className='text-[13px] font-normal text-black'>$298</h3>

            </div>

               <div className='w-[251px] h-[348px] group relative'>
                <div className=' absolute top-[140px] right-3 opacity-0 group-hover:opacity-100  text-[20px] '>+</div>
                <Image width={251} height={279} className='bg-gray-400'  src={productImg} alt='product-img' />
                <h2 className='text-[13px] mt-[13px] font-normal text-black'> Classic Easy Zipper Tote</h2>
                <h3 className='text-[13px] font-normal text-black'>$298</h3>

            </div>

               <div className='w-[251px] h-[348px] group relative'>
                <div className=' absolute top-[140px] right-3 opacity-0 group-hover:opacity-100  text-[20px] '>+</div>
                <Image width={251} height={279} className='bg-gray-400'  src={productImg} alt='product-img' />
                <h2 className='text-[13px] mt-[13px] font-normal text-black'> Classic Easy Zipper Tote</h2>
                <h3 className='text-[13px] font-normal text-black'>$298</h3>

            </div>

               <div className='w-[251px] h-[348px] group relative'>
                <div className=' absolute top-[140px] right-3 opacity-0 group-hover:opacity-100  text-[20px] '>+</div>
                <Image width={251} height={279} className='bg-gray-400'  src={productImg} alt='product-img' />
                <h2 className='text-[13px] mt-[13px] font-normal text-black'> Classic Easy Zipper Tote</h2>
                <h3 className='text-[13px] font-normal text-black'>$298</h3>

            </div>

               <div className='w-[251px] h-[348px] group relative'>
                <div className=' absolute top-[140px] right-3 opacity-0 group-hover:opacity-100  text-[20px] '>+</div>
                <Image width={251} height={279} className='bg-gray-400'  src={productImg} alt='product-img' />
                <h2 className='text-[13px] mt-[13px] font-normal text-black'> Classic Easy Zipper Tote</h2>
                <h3 className='text-[13px] font-normal text-black'>$298</h3>

            </div>


            </div>






        </Container>
    </section>
    
    
    
    
    
    </>
  )
}

export default Products