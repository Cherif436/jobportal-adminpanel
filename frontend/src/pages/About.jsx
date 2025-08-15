import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div className='px-4 py-16 mx-auto max-w-7xl'>
      <div className='grid items-center grid-cols-1 gap-8 md:grid-cols-2'>
        {/* left section */}
        <div>
          <img src={assets.hero_img} alt="" />
        </div>
        {/* right section */}
        <div>
          <h2 className='text-3xl font-semibold text-gray-800'>About our job portal</h2>
          <p className='mb-4 leading-relaxed text-gray-600'>We connect talented individuals with top employers worldwide. Our mission is to simply the job search process, making it faster, smarter, and more accessible for everyone. Wheter you're a job seeker or a company looking to hire, our platform offers the perfect solution</p>
          <p className='leading-relaxed text-gray-600'>Explore thousands of job listings, apply seamlessly, and take your career to the next level with our modern and intuitive platform.</p>
        </div>
      </div>

      <div className='p-6 mt-12 bg-gray-100 shadow-inner rounded-xl'>
        <h3 className='mb-3 text-2xl font-semibold text-gray-700'>Why choose us?</h3>
        <p className='leading-relaxed text-gray-600'>Thouands of verified job listings <br /> Easy application process <br /> Personalized job recommendations <br /> Secure and trustworthy platform</p>
        
      </div>
    </div>
  )
}

export default About
