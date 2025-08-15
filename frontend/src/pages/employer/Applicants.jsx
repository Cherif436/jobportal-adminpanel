import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const Applicants = () => {
  const { axios } = useContext(AppContext)
  const [applicantsData, setApplicantsData] = useState([])

  const fetchApplicants = async () => {
    try {
      const { data } = await axios.get("http://localhost:4000/application/employer-job-applicants")
      if(data.success) {
        setApplicantsData(data.applications)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }

  useEffect(() => {
    fetchApplicants()
  }, [])

  const handleStatusChange = async (id, status) => {
    try {
      const { data } = await axios.put(`http://localhost:4000/application/update-status/${id}`, { status })

      if(data.success) {
        fetchApplicants()
        toast.success(data.message)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }

  return (
    <div className='px-4 py-16 mx-auto max-w-7xl bg-gradient-to-b from-purple-200/70'>
      <h1 className='mb-8 text-2xl font-medium text-gray-800 md:text-5xl'>All applicants</h1>
      {!applicantsData || applicantsData.length === 0 ? (
        <div className='py-12 text-center'>
          <div className='text-lg text-gray-400'>
            <div className='mb-8 text-2xl font-medium text-gray-800 md:text-3xl'>No applicants found</div>
            
          </div>
        </div>
      ) : (
        <div className='overflow-hidden bg-white border border-gray-200 rounded-lg shadow-sm'>
          <div className='overflow-x-auto'>
            <table className='min-w-full divide-y divide-gray-200'>
              <thead className='bg-gray-50'>
                <tr>
                  <th className='px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase'>Name</th>
                  <th className='px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase'>Email</th>
                  <th className='px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase'>Phone</th>

                  <th className='px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase'>Applied Job</th>
                  <th className='px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase'>Application date</th>
                  <th className='px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase'>Resume</th>
                  <th className='px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase'>Status</th>
                </tr>
              </thead>
              <tbody className='bg-white divide-y divide-gray-200'>
                {
                  applicantsData.map((item, index) => (
                    <tr className='transition-colors hover:bg-gray-50 hover:cursor-pointer' key={index}>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <div className='text-sm font-medium text-gray-900'>
                          {item.applicant.name}
                        </div>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <div className='text-sm font-medium text-gray-900'>
                          {item.applicant.email}
                        </div>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <div className='text-sm font-medium text-gray-900'>
                          {item.applicant.phone}
                        </div>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <div className='text-sm font-medium text-gray-900'>
                          {item.job.title}
                        </div>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <div className='text-sm font-medium text-gray-900'>
                          {new Date(item.createdAt).toLocaleDateString({
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </div>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <div className='text-sm font-medium text-gray-900'>
                          <a href={`http://localhost:4000/uploads/${item.applicant.resume}`} target='_blank' rel="noopener noreferrer" className='text-blue-600 underline'>Resume</a>
                        </div>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <select className='px-2 py-1 text-xs font-semibold bg-gray-100 rounded-full focus:outline-none' onChange={(e) => handleStatusChange(item._id, e.target.value)}>
                          <option value="pending">Pending</option>
                          <option value="accepted">Accepted</option>
                          <option value="rejected">Rejected</option>
                        </select>
                        <div className='text-sm font-medium text-gray-900'>
                          {item.status}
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

export default Applicants
