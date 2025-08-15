import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { applicants, categories, companies, jobs } from "../assets/assets";
import toast from "react-hot-toast";
import axios from 'axios';
axios.defaults.withCredentials = true;

export const AppContext = createContext();

const AppContextProvider = ({children}) => {
  const navigate = useNavigate()
  
  const [user, setUser] = useState(false)
  const [employer, setEmployer] = useState(false)
  const [admin, setAdmin] = useState(false)

  const [categoriesData, setCategoriesData] = useState([])
  const [jobsData, setJobsData] = useState([])
  const [query, setQuery] = useState("")

  const [isJobApplied, setIsJobApplied] = useState(false)
  const [savedJobs, setSavedJobs] = useState([])

  const [companyData, setCompanyData] = useState([])
  const [applicantsData, setApplicantsData] = useState([])

  useEffect(() => {
    const fetchLoggedInUser = async () => {
      try {
        const { data } = await axios.get("http://localhost:4000/user/me")
        console.log("data", data);
        if(data.success) {
          setUser(data.user)
        }
      } catch (error) {
        toast.error(error.response.data.message)
      }
    }
    fetchLoggedInUser();
  }, [])

  const fetchApplicants = async () => {
    try {
      const { data } = await axios.get("http://localhost:4000/application/all-applications")
      if(data.success) {
        setApplicantsData(data.applications)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response.data.message)
    }
    
  }

  const fetchCompanies = async () => {
    try {
      const { data } = await axios.get("http://localhost:4000/company/all")
      if(data.success) {
        setCompanyData(data.companies)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response.data.mesage)
    }    
  }

  const fetchCategories = async () => {
    try {
      const { data } = await axios.get("http://localhost:4000/category/all")
      if(data.success) {
        setCategoriesData(data.categories)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response.data.message)
    }
    
  }

  const fetchJobs = async () => {
    try {
      const { data } = await axios.get("http://localhost:4000/job/all")
      if(data.success) {
        setJobsData(data.jobs)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response.data.message)
    }
    
  }

  const saveJob = (job) => {
    setSavedJobs((prev) => {
      const exists = prev.find((item) => item._id === job._id)
      if(exists) {
        return prev;
      } else {
        return [ ...prev, job ]
      }
    })
    toast.success("Job saved successfull")
  }

  useEffect(() => {   
    fetchJobs()
    fetchCategories()
    fetchApplicants()
    fetchCompanies()
  }, [])

  const value = { navigate, user, setUser, employer, setEmployer, admin, setAdmin, categoriesData, setCategoriesData, jobsData, query, setQuery, isJobApplied, setIsJobApplied, savedJobs, saveJob, companyData, setCompanyData, applicantsData, axios }

  return (    
    <AppContext.Provider value={value}>{children}</AppContext.Provider>
  )
}

export default AppContextProvider