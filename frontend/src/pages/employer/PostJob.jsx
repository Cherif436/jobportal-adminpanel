import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const PostJob = () => {
  const { navigate, axios, user } = useContext(AppContext)
  const [jobData, setJobData] = useState({
    title: "",
    company: "",
    description: "",
    location: "",
    salary: "",
    type: "",
    requirements: [],
    benefits: [],
    jobLevel: "",
    education: "",
    experience: "",
  })

  const handleChange = (e) => {
    setJobData({ ...jobData, [e.target.name]: e.target.value })
  }

  const [companies, setCompanies] = useState([])

  const fetchCompanies = async () => {
    try {
      const { data } = await axios.get("http://localhost:4000/company/get-employer-companies")
      if(data.success) {
        setCompanies(data.companies)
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

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const { data } = await axios.post("http://localhost:4000/job/post", jobData)
      if(data.success) {
        toast.success(data.message)
        navigate("/employer/jobs-list")
      }
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }

  return (
    <form onSubmit={handleSubmit} className='bg-white text-gray-500 max-w-3xl w-full mx-4 md:p-6 p-4 text-left text-sm rounded shadow-[0px_0px_10px_0px] shadow-black/10'>
      <h2 className='mb-6 text-2xl font-semibold text-center text-gray-800'>Post a new job</h2>

      <label htmlFor='job title'>Job title</label>
      <input type="text" name='title' value={jobData.title} onChange={handleChange} placeholder='Enter job title' className='w-full mt-1 border border-gray-500/30 focus:border-indigo-500 outline-none rounded py-2.5 px-4 mb-4' required />

      <label>Company name</label>
      <select name='company' onChange={handleChange} value={jobData.name} className='w-full mt-1 border border-gray-500/30 focus:border-indigo-500 outline-none rounded py-2.5 px-4 mb-4'>
        <option value="">Select a company</option>
        {
          companies.map((company) => (
            <option key={company._id} value={company._id}>{company.name}</option>
          ))
        }        
      </select>

      <label>Job description</label>
      <textarea name='description' value={jobData.description} onChange={handleChange} rows="3" placeholder='Description the job role' className='w-full mt-1 border border-gray-500/30 focus:border-indigo-500 outline-none rounded py-2.5 px-4 mb-4' required />

      <label>Location</label>
      <input type="text" name='location' value={jobData.location} onChange={handleChange} placeholder='Job location' className='w-full mt-1 border border-gray-500/30 focus:border-indigo-500 outline-none rounded py-2.5 px-4 mb-4' required />

      <label>Salary</label>
      <input type="text" name='salary' value={jobData.salary} onChange={handleChange} placeholder='e.g. $4000' className='w-full mt-1 border border-gray-500/30 focus:border-indigo-500 outline-none rounded py-2.5 px-4 mb-4' required />

      <label>Job type</label>
      <select name="type" value={jobData.type} onChange={handleChange} className='w-full border mt-1 border-gray-500/30 focus:border-indigo-500 outline-none rounded py-2.5 px-4 mb-4'>
        <option value="">Select type</option>
        <option value="Full-time">Full-time</option>
        <option value="Part-time">Part-time</option>
        <option value="Remote">Remote</option>
        <option value="Internship">Internship</option>
      </select>

      <label>Requirements</label>
      <textarea name='requirements' value={jobData.requirements} onChange={handleChange} rows="2" placeholder='Separate with commas' className='w-full mt-1 border border-gray-500/30 focus:border-indigo-500 outline-none rounded py-2.5 px-4 mb-4' required />

      <label>Benefits</label>
      <textarea name='benefits' value={jobData.benefits} onChange={handleChange} rows="2" placeholder='Separate with commas' className='w-full mt-1 border border-gray-500/30 focus:border-indigo-500 outline-none rounded py-2.5 px-4 mb-4' required />

      <label>Job level</label>
      <textarea name='jobLevel' value={jobData.jobLevel} onChange={handleChange} rows="2" placeholder='Separate with commas' className='w-full mt-1 border border-gray-500/30 focus:border-indigo-500 outline-none rounded py-2.5 px-4 mb-4' required />

      <label>Education</label>
      <input type="text" name='education' value={jobData.education} onChange={handleChange} placeholder='e.g. Bachelor degree' className='w-full mt-1 border border-gray-500/30 focus:border-indigo-500 outline-none rounded py-2.5 px-4 mb-4' required />

      <label>Experience</label>
      <input type="text" name='experience' value={jobData.experience} onChange={handleChange} placeholder='e.g. 5 Years' className='w-full mt-1 border border-gray-500/30 focus:border-indigo-500 outline-none rounded py-2.5 px-4 mb-4' required />

      <button type="submit" className='w-full my-3 bg-indigo-600 active:scale-95 transition py-2.5 rounded text-white'>Post job</button>
    </form>
  )
}

export default PostJob
