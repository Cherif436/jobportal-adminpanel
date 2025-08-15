import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const MyApplications = () => {
  const { axios, navigate } = useContext(AppContext)
  const [appliedJobs, setAppliedJobs] = useState([])

  const fetchAppliedJobs = async () => {
    try {
      const { data } = await axios.get("http://localhost:4000/application/student-applications")
      if(data.success) {
        setAppliedJobs(data.applications)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.reponse.data.message)
    }
  }

  useEffect(() => {
    fetchAppliedJobs()
  }, [])

  return (
    <div className='px-4 py-16 mx-auto max-w-7xl bg-gradient-to-b from-purple-200/70'>
      <h1 className='mb-8 text-2xl font-medium text-gray-800 md:text-5xl'>Applied jobs</h1>
      {!appliedJobs || appliedJobs.length === 0 ? (
        <div className='py-12 text-center'>
          <div className='text-lg text-gray-400'>
            <div className='mb-8 text-2xl font-medium text-gray-800 md:text-3xl'>No job applied</div>
            <p className='mt-4 text-gray-400'>Your job applications will appear here once you start applying.</p>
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
                  <th className='px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase'>Status</th>
                </tr>
              </thead>
              <tbody className='bg-white divide-y divide-gray-200'>
                {
                  appliedJobs.map((job, index) => (
                    <tr className='transition-colors hover:bg-gray-50 hover:cursor-pointer' onClick={() => navigate(`/job-details/${job._id}`)} key={index}>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <div className='text-sm font-medium text-gray-900'>
                          {job.job.title}
                        </div>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <div className='text-sm font-medium text-gray-900'>
                          {job.employer.name}
                        </div>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <div className='text-sm font-medium text-gray-900'>
                          {job.job.type}
                        </div>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <div className='text-sm font-medium text-gray-900'>
                          {job.job.location}
                        </div>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <div className='text-sm font-medium text-gray-900'>
                          {job.job.salary}€
                        </div>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <div className='text-sm font-medium text-gray-900'>
                          {job.status}
                        </div>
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

export default MyApplications
