import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const AllUsers = () => {
  const { axios } = useContext(AppContext)
  const [students, setStudents] = useState([])

  const fetchAllStudents = async () => {
    try {
      const { data, admin } = await axios.get("http://localhost:4000/user/all-students")
      if(data.success) {
        setStudents(data.students)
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
      <h2 className='text-2xl font-medium text-gray-800'>Students list</h2>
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
              <th className='px-4 py-2'>Resume</th>
            </tr>
          </thead>
          <tbody>
            {
              students.map((student) => (
                <tr key={student._id} className='border-t'>
                  <td className='px-4 py-2'><img src={`http://localhost:4000/uploads/${student.image}`} alt="profile" className='object-cover w-12 h-12 rounded-full' /></td>
                  <td className='px-4 py-2'>{student.name}</td>
                  <td className='px-4 py-2'>{student.email}</td>
                  <td className='px-4 py-2'>{student.phone}</td>
                  <td className='px-4 py-2'>{student.location}</td>
                  <td className='px-4 py-2'>{student.education}</td>
                  <td className='px-4 py-2'>{student.experience}</td>
                  <td className='px-4 py-2'>{student.skills}</td>
                  <td className='px-4 py-2'>{student.bio}</td>
                  <td className='px-4 py-2'>
                    <a href={`http://localhost:4000/uploads/${student.resume}`} className='text-blue-500 hover:underline'>Resume</a>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AllUsers
