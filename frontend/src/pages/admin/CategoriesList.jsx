import React, { useContext } from 'react'
import { AppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const CategoriesList = () => {
  const { categoriesData, setCategoriesData, axios } = useContext(AppContext)

  const handleDelete = async (id) => {
    try {
      const { data } = await axios.delete(`http://localhost:4000/category/delete/${id}`)
      if(data.success) {
        setCategoriesData(categoriesData.filter((c) => c._id !== id))
        toast.success(data.message)
      } else {
        toast.error(data.message)
      }
      
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }

  return (
    <div className='p-6 bg-white rounded shadow'>
      <h2 className='mb-6 text-2xl font-semibold text-gray-800'>All categories</h2>

      <div className='overflow-x-auto'>
        <table className='min-w-full text-sm border border-gray-200'>
          <thead>
            <tr className='text-left bg-gray-100'>
              <th className='px-4 py-3 border-d'>Logo</th>
              <th className='px-4 py-3 border-d'>Category name</th>
              <th className='px-4 py-3 border-d'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {
              categoriesData.map((category) => (
                <tr key={category._id} className='bg-gray-50'>
                  <td className='px-4 py-3 border-b'>
                    <img src={`http://localhost:4000/uploads/${category.logo}`} alt="" className='object-cover w-12 h-12 border rounded' />
                  </td>
                  <td className='px-4 py-3 border-b'>
                    <p>{category.name}</p>
                  </td>
                  <td className='px-4 py-3 border-b'>
                    <button onClick={() => handleDelete(category._id)} className='px-3 py-1 text-white bg-red-500 rounded cursor-pointer hover:bg-red-600 acive:scale-95'>Delete</button>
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

export default CategoriesList
