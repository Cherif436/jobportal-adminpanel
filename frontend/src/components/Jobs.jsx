import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import JobCard from './JobCard'

const Jobs = () => {
  const { jobsData } = useContext(AppContext)

  return (
    <div className='py-16'>
      <h1 className="text-2xl font-semibold text-gray-800 md:text-5xl">Featured jobs</h1>

      <div className='grid items-center justify-center grid-cols-1 gap-12 my-8 md:gid-cols-2 lg:grid-cols-3'>
        {jobsData.map((job) => (
          <JobCard key={job._id} job={job} />
        ))}
      </div>
    </div>
  )
}

export default Jobs
