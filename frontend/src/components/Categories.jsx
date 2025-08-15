import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const Categories = () => {
  const colors = [
    "bg-blue-100 text-blue-800",
    "bg-green-100 text-green-800",
    "bg-yellow-100 text-yellow-800",
    "bg-purple-100 text-purple-800",
    "bg-pink-100 text-pink-800",
    "bg-indigo-100 text-indigo-800",
    "bg-red-100 text-red-800",
    "bg-teal-100 text-teal-800",
  ]

  const { categoriesData } = useContext(AppContext)

  return (
    <div className='py-16'>
      <h1 className="text-2xl font-semibold text-gray-800 md:text-5xl">Most popular categories</h1>

      <div className='grid grid-cols-1 gap-4 mt-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
        {
          categoriesData.map((item, index) => {
            const colorClass = colors[index % colors.length]
            return (
              <div key={index} className={`flex fmax-w-[250px] items-center justify-center gap-1 border border-gray-300 rounded-xl py-6 px-4 shadow ${colorClass}`}>
                <img src={`http://localhost:4000/uploads/${item.logo}`} alt='' className='object-cover w-16 h-16 bg-white rounded-full' />
                <div className='flex flex-col items-center justify-center px-6'>                 
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className='text-sm'>{item.positions} open positions</p>
                </div>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default Categories
