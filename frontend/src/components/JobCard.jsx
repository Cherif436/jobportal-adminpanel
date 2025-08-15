import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'

const JobCard = ({ job }) => {
  const { navigate } = useContext(AppContext)

  return (
    <div onClick={() => navigate(`/job-details/${job._id}`)} className='flex flex-col p-5 border border-gray-300 gap-1 rounded-md w-auto bg-gradient-to-r lg:w-[424px] from-purple-200/80 cursor-pointer'>
      <h1 className='text-2xl font-medium text-gray-800'>{job.title}</h1>
      <div className='flex items-center gap-4'>
        <p className='p-1 text-sm bg-green-300/40'>{job.type}</p>
        <p className='text-sm text-gray-800'>Salary: {job.salary}</p>
      </div>

      <div className='flex items-center gap-4 my-2'>
        <img src={`http://localhost:4000/uploads/${job.company.logo}`} alt="" className='w-[48px] h-[48px]' />
        <div className='flex flex-col items-center justify-between text-sm md:flex-row'>
          <h3 className='px-4'>{job.company.name}</h3>
          <h3>{job.location}</h3>
        </div>

        <div>
          <img src={assets.save_later_icon} alt="" className='w-12 h-12' />
        </div>
      </div>

      
    </div>
  )
}

export default JobCard
