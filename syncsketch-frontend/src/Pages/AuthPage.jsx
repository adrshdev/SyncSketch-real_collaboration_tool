import { useState } from "react";
import Login from "../Components/Login";
import Signup from "../Components/Signup";

const AuthPage = () => {

  const [isLogin, setIsLogin] = useState(true);

  return(
    <div className="min-h-screen flex items-center justify-center bg-[#0F172A] text-white px-4">
      <div className="w-full max-w-md bg-[#1E293B] rounded-2xl p-8 shadow-xl">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 tracking-tight">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
        {isLogin ? <Login/> : <Signup/>}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-400">{isLogin ? "Don't have an account?" : "Already have an account?"}<button className="text-blue-400 hover:underline ml-1" onClick={() => setIsLogin(!isLogin)}>{isLogin ? "SignUp" : "Login"}</button></p>
        </div>
      </div>
    </div>
  )
};

export default AuthPage;