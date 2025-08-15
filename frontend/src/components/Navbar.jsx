import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets.js'
import { Link } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const Navbar = () => {
  const { navigate, setQuery, setUser, user, axios } = useContext(AppContext)
  const [open, setOpen] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")

  const handleSearch = (e) => {
    if(e.key === "Enter" && input.trim() !== "") {
        setQuery(input)
        navigate("/all-jobs")
        setInput("")
    }
  }

  const logout = async () => {
    try {
       const { data } = await axios.get("http://localhost:4000/auth/logout")
       if(data.success) {
        setUser(false)
        navigate("/")
        toast.success(data.message)
       }
    } catch (error) {
        toast.error(error.response.data.message)
    }
  }
  
  return (
      <nav className="relative flex items-center justify-between px-6 py-4 transition-all bg-white border-b border-gray-300 md:px-16 lg:px-24 xl:px-32">

          <Link to={"/"}>
            <img src={assets.logo} alt="" />
          </Link>

          {/* Desktop Menu */}
          <div className="items-center hidden gap-8 sm:flex">
              <Link to={'/'}>Home</Link>
              <Link to={'/all-jobs'}>Jobs</Link>
              <Link to={'/about'}>About</Link>

              <div className="items-center hidden gap-2 px-3 text-sm border border-gray-300 rounded-full lg:flex">
                  <input className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500" type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleSearch}  placeholder="Search jobs..." />
                  
              </div>
              

              {user ? (
                <div className='relative inline-block' onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
                    <img src={`http://localhost:4000/uploads/${user.image}` || assets.user_profile} alt="" className='w-12 h-12 border border-gray-300 rounded-full cursor-pointer' />
                    {isOpen && (
                        <div className='absolute right-0 z-50 w-48 py-2 mt-2 bg-white rounded-lg shadow-lg'>
                            <p className='px-4 py-2 cursor-pointer hover:bg-gray-100' onClick={() => navigate('/my-applications')}>My application</p>
                            <p className='px-4 py-2 cursor-pointer hover:bg-gray-100' onClick={() => navigate('/profile')}>Profile</p>
                            <p className='px-4 py-2 text-red-500 cursor-pointer' onClick={logout}>Logout</p>
                        </div>
                    )}
                    </div>
                ) : (<button onClick={() => navigate("/login") } className="px-8 py-2 text-white transition bg-indigo-500 rounded-full cursor-pointer hover:bg-indigo-600">
                  Login
              </button>)}

              
          </div>

          <button onClick={() => open ? setOpen(false) : setOpen(true)} aria-label="Menu" className="sm:hidden">
              {/* Menu Icon SVG */}
              <svg width="21" height="15" viewBox="0 0 21 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="21" height="1.5" rx=".75" fill="#426287" />
                  <rect x="8" y="6" width="13" height="1.5" rx=".75" fill="#426287" />
                  <rect x="6" y="13" width="15" height="1.5" rx=".75" fill="#426287" />
              </svg>
          </button>

          {/* Mobile Menu */}
          <div className={`${open ? 'flex' : 'hidden'} absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm md:hidden`}>
              <Link to={'/'}>Home</Link>
              <Link to={'/all-jobs'}>Jobs</Link>
              <Link to={'/about'}>About</Link>
              <button onClick={() => navigate("/login") } className="px-6 py-2 mt-2 text-sm text-white transition bg-indigo-500 rounded-full cursor-pointer hover:bg-indigo-600">
                  Login
              </button>
          </div>

      </nav>
  )
}

export default Navbar
