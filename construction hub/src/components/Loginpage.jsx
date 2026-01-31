import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
    const [username,setusername]=useState("")
    const [password,setpassword]=useState("")
        const navigate = useNavigate()

    const handleSubmit=async(e)=>{
        e.preventDefault()
    // console.log(username,password);
    try{
        const response=await axios.post("http://localhost:8000/api/login",{username,password});
        console.log(response);
        const role= response.data.user.role
        if(role=="admin"){
            navigate("/admin")

        }
        else if(role=="staff"){
          localStorage.setItem("stafftLogId",response.data.user._id)
          navigate("/Staffhome")
        }
        else if(role=="client"){
                    localStorage.setItem("clientLogId",response.data.user._id)

          navigate("/Clienthome")

        }
    }
    catch(e){
        console.log(e);
        
    }


    }
  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: "linear-gradient(135deg, #f5d4c8, #fceeee, #ecb4a6)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow Background Circles */}
      <div
        style={{
          position: "absolute",
          width: "600px",
          height: "600px",
          background: "#f7c772",
          borderRadius: "50%",
          filter: "blur(200px)",
          top: "-150px",
          left: "-150px",
          opacity: 0.4,
        }}
      ></div>

      <div
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          background: "#f2a76d",
          borderRadius: "50%",
          filter: "blur(200px)",
          bottom: "-120px",
          right: "-120px",
          opacity: 0.3,
        }}
      ></div>

      {/* Glass Login Card */}
      <div
        className="card p-5 shadow-lg"
        style={{
          width: "380px",
          background: "rgba(255, 255, 255, 0.45)",
          backdropFilter: "blur(15px)",
          borderRadius: "20px",
          border: "1px solid rgba(255, 255, 255, 0.4)",
        }}
      >
        <h2 className="text-center mb-4 fw-bold text-dark">
          Welcome Back
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Username */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Username</label>
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="Enter your username"
              onChange={(e)=>setusername(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control form-control-lg"
              placeholder="Enter your password"
              onChange={(e)=>setpassword(e.target.value)}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn btn-warning btn-lg w-100 text-white fw-bold"
            style={{
              background: "linear-gradient(90deg, #ff9a3c, #ff7f51)",
              border: "none",
            }}
          >
            Login
          </button>

          {/* Signup Link */}
          {/* <p className="text-center mt-3">
            Don’t have an account?
            <a href="#" className="text-danger fw-semibold ms-1">
              Sign Up
            </a>
          </p> */}
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
