import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <div className="flex flex-col min-h-full bg-white font-sans overflow-y-auto">
      {/* Blue Header - Size thoda chota kiya taaki fields fit ho jayein */}
      <div className="h-28 bg-blue-600 rounded-b-[35px] flex items-center justify-center shadow-lg mb-6 shrink-0">
        <div className="w-14 h-14 bg-white/20 rounded-2xl backdrop-blur-md flex items-center justify-center border border-white/30">
          <span className="text-white text-2xl font-bold">RT</span>
        </div>
      </div>

      <div className="px-8 flex flex-col w-full box-border pb-10">
        <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
          Welcome Back
        </h1>
        <p className="text-gray-400 mt-1 mb-6 text-sm font-medium">
          Please enter your details to sign in
        </p>
        
        <form onSubmit={handleLogin} className="space-y-4 w-full">
          {/* Company Name */}
          <div className="flex flex-col gap-1 w-full">
            <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-wider">Company Name</label>
            <input 
              type="text" 
              placeholder="e.g. Tech Solutions"
              className="w-full box-border px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all text-gray-800 text-sm"
              required
            />
          </div>

          {/* Mobile Number */}
          <div className="flex flex-col gap-1 w-full">
            <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-wider">Mobile Number</label>
            <input 
              type="tel" 
              placeholder="+91 00000 00000"
              className="w-full box-border px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all text-gray-800 text-sm"
              required
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1 w-full">
            <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-wider">Email Address</label>
            <input 
              type="email" 
              placeholder="name@example.com"
              className="w-full box-border px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all text-gray-800 text-sm"
              required
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1 w-full">
            <label className="text-xs font-bold text-gray-700 ml-1 uppercase tracking-wider">Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full box-border px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all text-gray-800 text-sm"
              required
            />
          </div>

          {/* Options */}
          <div className="flex items-center justify-between px-1 py-1">
            <label className="flex items-center gap-2 text-[10px] font-bold text-gray-500 cursor-pointer">
              <input type="checkbox" className="w-3.5 h-3.5 accent-blue-600 rounded" />
              Remember me
            </label>
            <span className="text-[10px] font-bold text-blue-600 cursor-pointer hover:underline uppercase">
              Forgot password?
            </span>
          </div>

          {/* Button */}
          <button 
            type="submit"
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-base shadow-xl shadow-blue-100 hover:bg-blue-700 active:scale-95 transition-all mt-2"
          >
            Sign In
          </button>
        </form>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-400 font-medium">
            Don't have an account? 
            <span className="text-blue-600 font-bold ml-1 cursor-pointer hover:underline font-bold">Sign up</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;