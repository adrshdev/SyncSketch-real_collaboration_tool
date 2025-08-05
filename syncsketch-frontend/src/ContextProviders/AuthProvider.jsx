import { useNavigate } from "react-router-dom";
import API from "../api/authApi";
import { AuthContext } from "../context/AuthContext";
import { useState, useEffect } from "react";

const AuthProvider = ({children}) => {

  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const fetchUser = async() => {
      const token = localStorage.getItem("TOKEN");
      if(!token){
        navigate('/landing')
      }
      try{
        const res = await API.get('http://localhost:5000/user/me', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setCurrentUser(res.data.currentUser);
      }catch(err){
        console.error("AuthProvider: Token invalid or fetch failed", err);
        localStorage.removeItem("TOKEN");
      }
    }   
    fetchUser();

  }, []);

  console.log(currentUser);
  

  return(
    <AuthContext.Provider value={{currentUser, setCurrentUser}}>
      {children}
    </AuthContext.Provider>
  );

};

export default AuthProvider


