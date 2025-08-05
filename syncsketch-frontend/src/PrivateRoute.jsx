import { useNavigate } from "react-router-dom";

const PrivateRoute = ({children}) => {

  const navigate = useNavigate();

  const token = localStorage.getItem('TOKEN');
  
  return token ? children : navigate('/auth');
};

export default PrivateRoute;