import React, { useState } from 'react'
import { API_URL } from '../../data/apiPath';

const Register = ({showLoginHandler}) => {
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const handleSubmit = async(e)=>{
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}vendor/register`,
        {method:'POST',headers:{'Content-Type' : 'application/json'},
        body: JSON.stringify({username, email, password})
        
      });
      const data = response.json();
      if(response.ok){
        console.log(data);
        setUserName("");
        setEmail("");
        setPassword("");
        alert("vendor register successfully")
        showLoginHandler()
      }
    } catch (error) {
      console.log("registration failed", error);
      alert("Registration failed")
    }
  }
  return (
     <div className="flex items-center justify-center min-h-screen w-full px-4">
      <div className="w-full max-w-sm bg-white shadow-lg rounded-xl p-6">
        <h3 className="text-center text-2xl font-semibold text-gray-700 mb-6">Vendor Register</h3>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
           {/* User Name */}
          <div className="flex flex-col">
            <label className="text-gray-600 mb-1">Username</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              name="username"
              value={username}
              onChange={(e)=>setUserName(e.target.value)}
              placeholder="Enter your name"
              required
            />
          </div>
          {/* Email */}
          <div className="flex flex-col">
            <label className="text-gray-600 mb-1">Email</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="email"
              name="email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          {/* Password */}
          <div className="flex flex-col">
            <label className="text-gray-600 mb-1">Password</label>
            <input
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="password"
              name="password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          {/* Button */}
          <button type='submit'
            className="bg-blue-600 hover:bg-blue-700 transition-colors text-white py-2 rounded-lg mt-3">
            Submit
          </button>
        </form>
      </div>
    </div>
  )
}

export default Register