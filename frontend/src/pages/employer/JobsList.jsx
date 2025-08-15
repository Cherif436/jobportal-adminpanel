import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const JobsList = () => {
  const { navigate, axios, user } = useContext(AppContext)
  const [jobsData, setJobsData] = useState([])

  const fetchMyjobs = async () => {
    try {
      const { data } = await axios.get("http://localhost:4000/job/employer-jobs")
      if(data.success) {
        setJobsData(data.jobs)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }

  useEffect(() => {
    fetchMyjobs()    
  }, [])

  const deleteJob = async (id) => {
    try {
      const { data } = await axios.delete(`http://localhost:4000/job/delete/${id}`)
      if(data.success) {
        setJobsData(jobsData.filter((job) => job._id !== id))
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }

  return (
    <div className='px-4 py-16 mx-auto max-w-7xl bg-gradient-to-b from-purple-200/70'>
      <h1 className='mb-8 text-2xl font-medium text-gray-800 md:text-5xl'>All jobs</h1>
      {!jobsData || jobsData.length === 0 ? (
        <div className='py-12 text-center'>
          <div className='text-lg text-gray-400'>
            <div className='mb-8 text-2xl font-medium text-gray-800 md:text-3xl'>No job found</div>
            
          </div>
        </div>
      ) : (
        <div className='overflow-hidden bg-white border border-gray-200 rounded-lg shadow-sm'>
          <div className='overflow-x-auto'>
            <table className='min-w-full divide-y divide-gray-200'>
              <thead className='bg-gray-50'>
                <tr>
                  <th className='px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase'>Job details</th>
                  <th className='px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase'>Company</th>
                  <th className='px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase'>Type</th>
                  <th className='px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase'>Location</th>
                  <th className='px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase'>Salary</th>
                  <th className='px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase'>Action</th>
                </tr>
              </thead>
              <tbody className='bg-white divide-y divide-gray-200'>
                {
                  jobsData.map((job, index) => (
                    <tr className='transition-colors hover:bg-gray-50 hover:cursor-pointer' onClick={() => navigate(`/job-details/${job._id}`)} key={index}>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <div className='text-sm font-medium text-gray-900'>
                          {job.title}
                        </div>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <div className='text-sm font-medium text-gray-900'>
                          {job.company.name}
                        </div>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <div className='text-sm font-medium text-gray-900'>
                          {job.type}
                        </div>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <div className='text-sm font-medium text-gray-900'>
                          {job.location}
                        </div>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <div className='text-sm font-medium text-gray-900'>
                          {job.salary}€
                        </div>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <button onClick={() => deleteJob(job._id)} className='px-4 py-1 text-white bg-red-500 rounded cursor-pointer hover:bg-red-600'>Delete</button>
                      </td>
                    </tr>
                  ))
                }
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default JobsList
