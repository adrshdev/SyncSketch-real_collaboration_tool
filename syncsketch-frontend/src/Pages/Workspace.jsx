import { useNavigate } from "react-router-dom";
import BoardsList from "../Components/BoardsList";
import CreateBoard from "../Components/CreateBoard";
import useAuth from "../hooks/useAuth";
import { useEffect, useRef, useState } from "react";

const Workspace = () => {

  const navigate = useNavigate();
  const dropdownRef = useRef();

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const {currentUser, setCurrentUser} = useAuth()

  const handleLogout = () => {
    localStorage.removeItem('TOKEN');
    setCurrentUser(null);
    navigate('/landing')
  }

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if(dropdownRef.current && !dropdownRef.current.contains(event.target)){
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [])
  
  return(
    <div className="min-h-screen p-6 bg-[#0F172A] text-white">
      <div className="flex justify-between items-center mb-8 relative">
        <h1 className="text-3xl font-bold">Welcome, {currentUser?.fullname || 'Guest'}</h1>
        <div className="relative" ref={dropdownRef}>
          <button onClick={toggleDropdown} className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-white font-bold uppercase">{currentUser?.fullname?.[0] || "U"}</button>
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded shadow-lg z-50">
              <div className="p-4 border-b">
                <p className="font-semibold">{currentUser?.fullname}</p>
                <p className="text-sm text-gray-600">{currentUser?.email}</p>
              </div>
              <button onClick={handleLogout} className="w-full text-left px-4 py-2 hover:bg-gray-100">Logout</button>
            </div>
          )}
        </div>
      </div>
      <CreateBoard/>
      <BoardsList/>
    </div>
  )
};

export default Workspace;