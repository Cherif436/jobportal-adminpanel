import Job from "../models/jobModel.js";

export const postJob = async (req, res) => {
  try {
    const { id } = req.user;
    const { title, company, description, location, salary, type, requirements, benefits, jobLevel, education, experience } = req.body;

    const job = await Job.create({ title, company, description, location, salary, type, requirements, benefits, jobLevel, education, experience, createdBy: id }) 

    return res.json({ success: true, message: "Job postyed", job })

  } catch (error) {
    return res.json({ success: false, message: "Internal server internal" })
  }
}

export const getEmployerJobs = async (req, res) => {
  try {
    const { id } = req.user;
    const jobs = await Job.find({ createdBy: id }).populate("company").sort({ createdAt: -1 })
    return res.json({ success: true, jobs })
  } catch (error) {
    return res.json({ success: false, message: "Internal server internal" })
  }
}

export const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find().populate("company").sort({ createdAt: -1 })
    return res.json({ success: true, jobs })
  } catch (error) {
    return res.json({ success: false, message: "Internal server internal" })
  }
}

export const deleteJob = async (req, res) => {
  try {
    const { id } = req.user;
    const { jobId } = req.params;
    const job = await Job.findById(jobId)
    if(!job) {
      return res.json({ success: false, message: "Job not found" })
    }
    if(job.createdBy !== id) {
      return res.json({ success: false, message: "unauthorized" })
    }
    
    await Job.findByIdAndDelete(jobId)
    
    return res.json({ success: true, message: "Job deleted successfully" })
    
  } catch (error) {
    return res.json({ success: false, message: "Internal server internal" })
  }
}