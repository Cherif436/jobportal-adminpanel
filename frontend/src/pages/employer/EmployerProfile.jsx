import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const EmployerProfile = () => {
  const { axios, employer, setEmployer } = useContext(AppContext)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    education: "",
    experience: "",
    skills: "",
    about: "",
    profileImage: null,
  })
  const [preview, setPreview] = useState(null)

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if(files) {
      setFormData({ ...formData, [name]: files[0] })
    } else {
      setFormData({ ...formData, [name]: value })
    }
  }

  useEffect(() => {
    if(employer) {
      setFormData({
        name: employer.name,
        email: employer.email,
        phone: employer.phone,
        location: employer.location,
        education: employer.education,
        experience: employer.experience,
        skills: employer.skills,
        about: employer.bio,
        resume: employer.resume,
        profileImage: employer.image
      })
    }
  }, [employer])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const formPayload = new FormData()
      formPayload.append("name", formData.name)
      formPayload.append("email", formData.email)
      formPayload.append("phone", formData.phone)
      formPayload.append("location", formData.location)
      formPayload.append("education", formData.education)
      formPayload.append("experience", formData.experience)
      formPayload.append("skills", formData.skills)
      formPayload.append("about", formData.about)
      formPayload.append("profileImage", formData.profileImage)

      const { data } = await axios.put(`http://localhost:4000/user/update-profile-employer/${employer._id}`, formPayload, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      })

      if(data.success) {
        setEmployer(data.employer);
        toast.success(data.message);
      }
    } catch (error) {
      toast.error(error.response.data.message)
    }

  }

  return (
    <div className='max-w-3xl p-6 mx-auto mt-8 bg-white rounded-lg shadow'>
      <h2 className='mb-4 text-2xl font-semibold'>My profile</h2>
      <form onSubmit={handleSubmit} className='space-y-4'>
        <div>
          {
            preview && (
              <img src={preview} alt="preview" className='object-cover w-24 h-24 mb-4 rounded-full' />
            )
          }
        </div>

        {formData.profileImage && (
          <img src={`http://localhost:4000/uploads/${formData.profileImage}`} alt="" className='object-cover w-24 h-24 mb-4 rounded-full' />
        )}

        <div>
          <label className='block mb-1 font-semibold'>Profile image</label>
          <input type='file' name='profileImage' onChange={handleChange} className='p-2 border border-gray-100 rounded-md' />
        </div>

        <div>
          <label className='block mb-1 font-semibold'>Full name</label>
          <input type='text' name='name' value={formData.name} onChange={handleChange} className='w-full p-2 border border-gray-100 rounded-md' />
        </div>

        <div>
          <label className='block mb-1 font-semibold'>E-mail</label>
          <input type='email' name='email' value={formData.email} onChange={handleChange} className='w-full p-2 border border-gray-100 rounded-md' />
        </div>

        <div>
          <label className='block mb-1 font-semibold'>Phone number</label>
          <input type='text' name='phone' value={formData.phone} onChange={handleChange} className='w-full p-2 border border-gray-100 rounded-md' />
        </div>

        <div>
          <label className='block mb-1 font-semibold'>Location</label>
          <input type='text' name='location' value={formData.location} onChange={handleChange} className='w-full p-2 border border-gray-100 rounded-md' />
        </div>

        <div>
          <label className='block mb-1 font-semibold'>Education</label>
          <input type='text' name='education' value={formData.education} onChange={handleChange} className='w-full p-2 border border-gray-100 rounded-md' />
        </div>

        <div>
          <label className='block mb-1 font-semibold'>Experience</label>
          <input type='text' name='experience' value={formData.experience} onChange={handleChange} className='w-full p-2 border border-gray-100 rounded-md' />
        </div>

        <div>
          <label className='block mb-1 font-semibold'>Skills</label>
          <textarea name='skills' value={formData.skills} onChange={handleChange} className='w-full p-2 border border-gray-100 rounded-md' rows="2" placeholder='React, Node, MongoDB' />
        </div>

        <div>
          <label className='block mb-1 font-semibold'>About</label>
          <textarea name='about' value={formData.about} onChange={handleChange} className='w-full p-2 border border-gray-100 rounded-md' rows="3" placeholder='Tell us something about yourself...' />
        </div>

        <button type='submit' className='px-4 py-2 text-white bg-indigo-600 rounded hover:bg-indigo-700'>Update profile</button>
      </form>
    </div>
  )
}

export default EmployerProfile