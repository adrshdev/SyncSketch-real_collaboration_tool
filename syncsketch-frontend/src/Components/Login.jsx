import { useState } from "react";
import API from "../api/authApi";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  const [form, setForm] = useState({email: "", password: ""});
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try{
      const res = await API.post('/auth/login', form);
      if(res?.data?.success){
        console.log(res.data);
        setMessage(res.data.message);
        localStorage.setItem('TOKEN', res.data.token);
        navigate('/workspace');
      }
    }catch(err){
      setError(err.message);
    }finally{
      setLoading(false);
    }
  }

  return(
    <form className="space-y-4" onSubmit={handleSubmit}>
      <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-black" required />
      <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-black" required />
      {error && <p className="text-red-500 text-sm">{error}</p>}
      {message && <p className="text-green-500 text-sm">{message}</p>}
      <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg">{loading ? 'Logging In' : 'Log In'}</button>
    </form>
  )
};

export default Login;