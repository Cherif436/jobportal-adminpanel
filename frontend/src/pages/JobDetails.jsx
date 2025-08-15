import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import { useParams } from 'react-router-dom'
import { assets } from '../assets/assets'
import { toast } from 'react-hot-toast'

const JobDetails = () => {
  const { jobsData, isJobApplied, setIsJobApplied, savedJobs, saveJob, axios } = useContext(AppContext)
  const { id } = useParams()
  const job = jobsData.find((job) => job._id === id)

  const handleApplyJob = async (id) => {
    try {
      const { data } = await axios.post("http://localhost:4000/application/apply", { jobId: id })
      if(data.success) {
        setIsJobApplied(true)
        toast.success(data.message)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.reponse.data.message)
    }
  }

  return (
    <div className='py-16'>
      <h1 className='text-2xl font-semibold text-gray-800 md:text-5xl'>Job details</h1>
      <div className='flex flex-col items-center justify-center w-full gap-10 mt-10 md:flex-row'>
        {/* left section */}
        <div className='flex flex-col'>
          <div className='flex items-center gap-5'>
            <img src={`http://localhost:4000/uploads/${job.company.logo}`} alt="" className='w-[86px] h-[86px]' />
            <div>
              <h2 className='text-lg font-semibold md:text-2xl'>{job.title}</h2>
              <p className='text-xs sm:text-base'>at {job.company.name} <span className='p-1 ml-2 rounded bg-green-200/40'>{job.type}</span></p>
            </div>
          </div>

          {/* job description */}
          <div className='flex flex-col gap-4 my-2'>
            <h4 className='text-lg font-semibold text-gray-800'>Job description</h4>
            <p>{job.description}</p>
          </div>

          {/* job requirements */}
          <div className='flex flex-col gap-4 my-1'>
            <h4 className='text-lg font-semibold text-gray-800'>Job requirements</h4>
            <ul className='list-disc'>
              {
                job.requirements.map((item, index) => (
                  <li key={index} className='text-gray-700'>{item}</li>
                ))
              }             
            </ul>
            <p>{job.requirements}</p>
          </div>

          {/* job benefits */}
          <div>
            <h4 className='text-lg font-semibold text-gray-800'>Job benefits</h4>
            <ul className='list-disc'>
              {
                job.benefits.map((item, index) => (
                  <li key={index} className='text-gray-700'>{item}</li>
                ))
              }
            </ul>
          </div>
        </div>
        {/* right section */}
        <div className='flex flex-col'>
          <div className='flex gap-4'>
            <div onClick={() => saveJob(job)}>
              <img src={assets.save_later_icon} alt="" className='cursor-pointer' />
            </div>
            <button onClick={() => handleApplyJob(job._id)} disabled={isJobApplied} className={`px-10 py-1 cursor-pointer ${isJobApplied ? 'bg-gray-400' : 'bg-indigo-600'}text-white transition rounded-full`}>{isJobApplied ? "Applied" : "Apply now"}</button>
          </div>

          {/* job salary */}
          <div className='flex flex-col gap-3 p-3 my-5 border border-gray-300'>
            <p className='text-base font-medium text-gray-800'>Salary: {job.salary}€</p>
            <div className='flex items-center gap-4'>
              <p className='text-base font-medium text-gray-800'>Job location: </p>
              <p>{job.location}</p>
            </div>
          </div>

          {/* job preview */}
          <div className='flex flex-col gap-3 p-4 my-1 border border-gray-300'>
            <p className='text-xl font-bold text-gray-800'>Job overview</p>
            <div className='flex flex-col gap-2'>
              <p>Posted date: {new Date(job.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric"
              })}</p>
              <p>Job level: {job.jobLevel}</p>
              <p>Education: {job.education}</p>
              <p>Experience: {job.experience}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default JobDetails
