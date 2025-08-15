import React, { useContext } from 'react'
import { AppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const AllCompanies = () => {
  const { companyData, setCompanyData, navigate } = useContext(AppContext)

  

  return (
    <div className='w-full max-w-4xl px-6 mx-auto mt-10 bg-white rounded-lg'>
      <div className='flex items-center justify-between mb-6'>
        <h2 className='text-2xl font-medium text-gray-800 md:text-4xl'>Companies list</h2>
      </div>

      <table className='w-full overflow-hidden border border-gray-300 rounded'>
        <thead className='bg-gray-50'>
          <tr>
            <th className='p-3 text-left border-b'>Logo</th>
            <th className='p-3 text-left border-b'>Name</th>
            <th className='p-3 text-left border-b'>About</th>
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
              </tr>
            ))
          }
        </tbody>
      </table>
      
    </div>
  )
}

export default AllCompanies
