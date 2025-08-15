import React, { useContext } from 'react'
import { AppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';
import { Link, Outlet } from 'react-router-dom';
import { assets } from '../../assets/assets';

const AdminLayout = () => {

  const { navigate, setAdmin, axios } = useContext(AppContext)

  const sidebarLinks = [
      { name: "Categories", path: "/admin" },
      { name: "Add category", path: "/admin/add-category" },
      { name: "Companies", path: "/admin/all-companies" },
      { name: "Applications", path: "/admin/all-applications" },
      { name: "All users", path: "/admin/all-users" },
      { name: "All employers", path: "/admin/all-employers" },
      { name: "Jobs", path: "/admin/jobs" }
  ];

  const logout = async () => {
    try {
       const { data } = await axios.get("http://localhost:4000/auth/logout")
       if(data.success) {
        setAdmin(false)
        navigate("/")
        toast.success(data.message)
       }
    } catch (error) {
        toast.error(error.response.data.message)
    }
  }

  return (
      <>
          <div className="flex items-center justify-between px-4 py-3 transition-all duration-300 bg-white border-b border-gray-300 md:px-8">
              <Link to={"/employer"}>
                <img src={assets.logo} alt="" />
              </Link>
              <div className="flex items-center gap-5 text-gray-500">
                  <p>Admin</p>
                  <button onClick={logout} className='px-4 py-1 text-sm border rounded-full'>Logout</button>
              </div>
          </div>
          <div className='flex'>
            <div className="md:w-64 w-16 border-r h-[550px] text-base border-gray-300 pt-4 flex flex-col transition-all duration-300">
                {sidebarLinks.map((item, index) => (
                    <Link to={item.path} key={index}
                        className={`flex items-center py-3 px-4 gap-3 
                            ${index === 0 ? "border-r-4 md:border-r-[6px] bg-indigo-500/10 border-indigo-500 text-indigo-500"
                                : "hover:bg-gray-100/90 border-white text-gray-700"
                            }`
                        }
                    >
                        {item.icon}
                        <p className="hidden text-center md:block">{item.name}</p>
                    </Link>
                ))}
            </div>
            <Outlet />
          </div>
      </>
  );
};

export default AdminLayout