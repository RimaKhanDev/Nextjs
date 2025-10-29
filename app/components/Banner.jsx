import React from 'react'
import bannerImg from '../../public/content.png'
import Container from './container'
import Image from 'next/image'

const Banner = () => {
  return (
    <>
<section className="bg-gray-100 py-12">
  <Container>
    <div className="flex flex-col md:flex-row items-center">
      <div className="md:w-1/2">
        <h2 className="text-3xl font-bold mb-4">Welcome to Our Store</h2>
        <p className="text-lg mb-8">
          Discover the best products at unbeatable prices.
        </p>
        <button className="bg-teal-500 text-white py-2 px-4 rounded">
          Shop Now
        </button>
      </div>
      <div className="md:w-1/2">
        <Image
          src={bannerImg}
          alt="Banner Image"
          layout="responsive"
          objectFit="cover"
        />
      </div>
    </div>
  </Container>
</section>

    </>
  )
}

export default Banner
