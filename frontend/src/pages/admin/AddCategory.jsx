import React, { useContext, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const AddCategory = () => {
  const { navigate, axios } = useContext(AppContext)
  const [categoryData, setCategoryData] = useState({
    name: "",
    logo: null,
  })
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)

  const handleChange = (e) => {
    setCategoryData({ ...categoryData, [e.target.name]: e.target.value })
  }

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    console.log("selectedFile", selectedFile);
    setFile(selectedFile)
    setCategoryData({ ...categoryData, logo: selectedFile })
    if(selectedFile) {
      const imageUrl = URL.createObjectURL(selectedFile);
      setPreview(imageUrl)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formPayload = new FormData();
      formPayload.append("name", categoryData.name)
      formPayload.append("logo", categoryData.logo)

      const { data } = await axios.post("http://localhost:4000/category/add", formPayload, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      })
      if(data.success) {
        toast.success(data.message)
        navigate("/admin")
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className='flex items-center w-full max-w-4xl mx-auto'>
      <form onSubmit={handleSubmit} className='bg-white text-gray-500 max-w-96 mx-4 md:p-6 p-4 text-left text-sm rounded shadow-[0px_0px_10px_0px] shadow-black/10'>
        <h2 className='mb-6 text-2xl font-semibold text-center text-gray-800'>Add new category</h2>

        <div className='w-full my-4'>
          {preview && (
            <div className='flex justify-center mb-3'>
              <img src={preview} alt="Profile preview" className='object-cover w-24 h-24 border rounded-full shadow' />
            </div>
          )}

          <input type='file' accept='image/*' onChange={handleFileChange} className='block w-full text-sm text-gray-500 cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100' />
        </div>

        <label htmlFor='company'>Company name</label>
        <input type='text' name='name' value={categoryData.name} onChange={handleChange} className='w-full border mt-1 border-gray-500/30 focus:border-indigo-500 outline-none rounded py-2.5 px-4' placeholder='Enter category name' />

        <button type='submit' className='w-full my-3 bg-indigo-600 active:scale-95 transition py-2.5 rounded text-white'>Add category</button>
      </form>
    </div>
  )
}

export default AddCategory
