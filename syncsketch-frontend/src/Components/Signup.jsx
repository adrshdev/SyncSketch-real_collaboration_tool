import { useState } from "react";
import API from '../api/authApi';
import { useNavigate } from "react-router-dom";

const Signup = () => {

  const navigate = useNavigate();

  const [form, setForm] = useState({fullname: "", email: "", password: ""});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  }

  const handleSubmit = async(e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    try{
      const res = await API.post('/auth/signup', form);
      console.log(res);
      if(res?.data?.success){
        setMessage(res.data.message);
        localStorage.setItem('TOKEN', res.data.token);
        navigate('/workspace');
      }
    }catch(err){
      setError(err || 'Signup Failed');
    }finally{
      setLoading(false);
    }
  }

  return(
    <form className="space-y-4" onSubmit={handleSubmit}>
      <input type="text" name="fullname" placeholder="FullName" value={form.fullname} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-black" required />
      <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-black" required />
      <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-black" required />
      {error && <p className="text-red-500 text-sm">{error.message}</p>}
      {message && <p className="text-green-500 text-sm">{message}</p>}
      <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700" disabled={loading}>
        {loading ? 'Signing Up...' : 'Sign Up'}
      </button>
    </form>
  )
};

export default Signup;