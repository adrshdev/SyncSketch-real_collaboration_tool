import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const HomeRedirect = () => {

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('TOKEN');
    if(token){
      navigate('/workspace');
    }else{
      navigate('/landing')
    }
  }, [])

  return null;
}

export default HomeRedirect;