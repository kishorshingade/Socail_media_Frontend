import React, { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constance";

const Login = () => {
  const navigate = useNavigate()
  const [emailId, setEmailId] = useState("tony@gmail.com");
  const [password, setPassword] = useState("Pass@123");
  const [error, setError] = useState("")
  
  const dispatch = useDispatch();
  

  const handleLogin = async () =>{
  
      try{
         const res = await axios.post(`${BASE_URL}/login`,{
            emailId,
            password
         },{
            withCredentials:true
         })
         dispatch(addUser(res.data))
         return navigate("/feed")
      }catch(err){
        setError(err?.response?.data || "Something Went Wrong")
      }
  }
  return (
    <div className="flex items-center justify-center p-21">
      <div className="card card-border bg-base-100 w-96 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">Login</h2>

          <div>
            <input
              type="text"
              placeholder="Eamil"
              value={emailId}
              className="input input-primary"
              onChange={(e)=> setEmailId(e.target.value)}
            />
            <input
              type="text"
              placeholder="Password"
              className="input input-primary  mt-5"
              value={password}
              onChange={(e)=> setPassword(e.target.value)}
            />
          </div>
          <p className="text-red-600 text-center">{error}</p>

          <div className="card-actions justify-center m-4">
            
            <button className="btn btn-primary" onClick={handleLogin}>Login</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
