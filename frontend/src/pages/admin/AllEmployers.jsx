import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const AllEmployers = () => {
  const { axios } = useContext(AppContext)
  const [employers, setEmployers] = useState([])

  const fetchAllStudents = async () => {
    try {
      const { data, admin } = await axios.get("http://localhost:4000/user/all-employers")
      if(data.success) {
        setEmployers(data.employers)
      }
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }

  useEffect(() => {
    fetchAllStudents()    
  }, [])

  return (
    <div className='p-4'>
      <h2 className='text-2xl font-medium text-gray-800'>Employer list</h2>
      <div className='mt-10 overflow-auto'>
        <table className='min-w-full overflow-hidden bg-white shadow-md rounded-xl'>
          <thead className='text-left text-gray-700 bg-gray-100'>
            <tr>
              <th className='px-4 py-2'>Image</th>
              <th className='px-4 py-2'>Name</th>
              <th className='px-4 py-2'>E-mail</th>
              <th className='px-4 py-2'>Phone</th>
              <th className='px-4 py-2'>Location</th>
              <th className='px-4 py-2'>Education</th>
              <th className='px-4 py-2'>Experience</th>
              <th className='px-4 py-2'>Skills</th>
              <th className='px-4 py-2'>Bio</th>              
              {/* <th className='px-4 py-2'>Resume</th> */}
            </tr>
          </thead>
          <tbody>
            {
              employers.map((employer) => (
                <tr key={employer._id} className='border-t'>
                  <td className='px-4 py-2'><img src={`http://localhost:4000/uploads/${employer.image}`} alt="profile" className='object-cover w-12 h-12 rounded-full' /></td>
                  <td className='px-4 py-2'>{employer.name}</td>
                  <td className='px-4 py-2'>{employer.email}</td>
                  <td className='px-4 py-2'>{employer.phone}</td>
                  <td className='px-4 py-2'>{employer.location}</td>
                  <td className='px-4 py-2'>{employer.education}</td>
                  <td className='px-4 py-2'>{employer.experience}</td>
                  <td className='px-4 py-2'>{employer.skills}</td>
                  <td className='px-4 py-2'>{employer.bio}</td>
                  {/* <td className='px-4 py-2'>
                    <a href={`http://localhost:4000/uploads/${student.resume}`} className='text-blue-500 hover:underline'>Resume</a>
                  </td> */}
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AllEmployers
