import { useState } from "react"
import API from "../api"
import { Link,useNavigate } from "react-router-dom"

function Login() {

  const navigate=useNavigate()

  const [data,setData]=useState({

    email:"",
    password:""

  })

  const handleChange=(e)=>{

    setData({

      ...data,
      [e.target.name]:e.target.value

    })

  }

  const handleSubmit=async()=>{

    try{

      const res=await API.post(

        "/login",
        data

      )

      localStorage.setItem(
        "token",
        res.data.token
      )

      localStorage.setItem(
        "name",
        res.data.name
      )

      alert(
        "Login Successful"
      )

      navigate("/")

    }

    catch(err){

      console.log(err)

      if(
        err.response?.status===404
      ){

        alert(
          "New User? Signup first"
        )

        navigate(
          "/signup"
        )

      }

      else{

        alert(
          "Invalid Email or Password"
        )

      }

    }

  }

  return(

    <div className="
      min-h-screen
      bg-black
      flex
      justify-center
      items-center
      px-4 sm:px-6
      py-6
    ">

      <div className="
        bg-zinc-900
        p-6 sm:p-8
        rounded-2xl
        w-full
        max-w-md
        text-white
      ">

        <h2 className="
          text-2xl sm:text-3xl
          font-bold
          text-center
          mb-6
        ">

          Login

        </h2>

        <div className="space-y-4">

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="
              w-full
              p-3
              rounded-xl
              bg-zinc-800
              border border-zinc-700
              outline-none
              text-white
              text-sm sm:text-base
              placeholder:text-gray-400
            "
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            className="
              w-full
              p-3
              rounded-xl
              bg-zinc-800
              border border-zinc-700
              outline-none
              text-white
              text-sm sm:text-base
              placeholder:text-gray-400
            "
          />

          <button
            onClick={handleSubmit}
            className="
              w-full
              bg-red-600
              p-3
              rounded-xl
              text-sm sm:text-base
            "
          >

            Login

          </button>

          <p className="text-center text-sm sm:text-base text-gray-400">

            New User?

            <Link
              to="/signup"
              className="text-red-500 ml-2"
            >

              Signup

            </Link>

          </p>

        </div>

      </div>

    </div>

  )

}

export default Login