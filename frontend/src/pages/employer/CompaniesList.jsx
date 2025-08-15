import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const CompaniesList = () => {
  const { navigate, axios } = useContext(AppContext)

  const [companyData, setCompanyData ] = useState([])

  const fetchCompanies = async () => {
    try {
      const { data } = await axios.get('http://localhost:4000/company/get-employer-companies')
      if(data.success) {
        setCompanyData(data.companies)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }

  useEffect(() => {
    fetchCompanies()
  }, [])

  const handleDelet = async (id) => {
    try {
      const { data } = await axios.delete(`http://localhost:4000/company/delete/${id}`)
      if(data.success) {
        setCompanyData(companyData.filter((c) => c._id !== id))
        toast.success(data.message)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }

  return (
    <div className='w-full max-w-4xl px-6 mx-auto mt-10 bg-white rounded-lg'>
      <div className='flex items-center justify-between mb-6'>
        <h2 className='text-2xl font-medium text-gray-800 md:text-4xl'>Companies list</h2>
        <button onClick={() => navigate('/employer/add-company')} className='px-4 py-2 ml-2 text-white bg-indigo-800 rounded cursor-pointer hover:bg-indigo-900'>Add company</button>
      </div>

      <table className='w-full overflow-hidden border border-gray-300 rounded'>
        <thead className='bg-gray-50'>
          <tr>
            <th className='p-3 text-left border-b'>Logo</th>
            <th className='p-3 text-left border-b'>Name</th>
            <th className='p-3 text-left border-b'>About</th>
            <th className='p-3 text-left border-b'>Delete</th>
          </tr>
        </thead>
        <tbody className='divide-y divide-gray-300'>
          {
            companyData.map((company) => (
              <tr key={company._id} className='hover:bg-gray-50'>
                <td className='p-3 border-b'>
                  <img src={`http://localhost:4000/uploads/${company.logo}`} alt="" className='object-cover w-16 h-16 border ' />
                </td>
                <td className='p-3 border-b'>
                  {company.name}
                </td>
                <td className='p-3 border-b'>
                  {company.about}
                </td>
                <td className='p-3 border-b'>
                  <button onClick={() => handleDelet(company._id)} className='px-4 py-2 text-white bg-red-500 rounded cursor-pointer hover:bg-red-600'>Delete</button>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
      
    </div>
  )
}

export default CompaniesList
