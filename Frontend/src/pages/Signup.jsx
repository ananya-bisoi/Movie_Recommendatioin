import { useState } from "react"
import API from "../api"
import { Link,useNavigate } from "react-router-dom"

function Signup(){

  const navigate=useNavigate()

  const [data,setData]=useState({

    username:"",
    email:"",
    password:""

  })

  const [errors,setErrors]=useState({})

  const validate=()=>{

    let newErrors={}

    const usernameRegex=
    /^[A-Za-z]+(?: [A-Za-z]+)*$/

    if(
      data.username.trim().length<3
    ){

      newErrors.username=
      "Username must be at least 3 characters"

    }

    else if(

      !usernameRegex.test(
        data.username.trim()
      )

    ){

      newErrors.username=
      "Username can contain only letters and optional spaces"

    }

    const emailRegex=
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if(

      !emailRegex.test(
        data.email
      )

    ){

      newErrors.email=
      "Invalid email format"

    }

    if(
      data.password.length<5
    ){

      newErrors.password=
      "Password must contain at least 5 characters"

    }

    setErrors(
      newErrors
    )

    return Object.keys(
      newErrors
    ).length===0

  }


  const handleChange=(e)=>{

    setData({

      ...data,

      [e.target.name]:
      e.target.value

    })


    setErrors({

      ...errors,

      [e.target.name]:
      ""

    })

  }


  const handleSubmit=async()=>{

    if(
      !validate()
    ) return


    try{

      const res=await API.post(

        "/signup",

        data

      )


      alert(
        res.data.message
      )


      navigate(
        "/login"
      )

    }

    catch(err){

      console.log(err)

      if(
        err.response?.status===400
      ){

        alert(
          "User already exists"
        )

      }

      else{

        alert(
          "Signup Failed"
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
w-full
max-w-md
bg-zinc-900
p-6 sm:p-8
rounded-2xl
text-white
shadow-xl
">

<h2 className="
text-2xl sm:text-3xl
font-bold
text-center
mb-6
">

Create Account

</h2>

<div className="space-y-4">

<input
name="username"
placeholder="Username"
value={data.username}
onChange={handleChange}
className="
w-full
p-3
rounded-xl
bg-zinc-800
border
border-zinc-700
outline-none
text-white
text-sm sm:text-base
placeholder:text-gray-400
"
/>

{
errors.username &&

<p className="text-red-500 text-sm">

{errors.username}

</p>

}

<input
name="email"
placeholder="Email"
value={data.email}
onChange={handleChange}
className="
w-full
p-3
rounded-xl
bg-zinc-800
border
border-zinc-700
outline-none
text-white
text-sm sm:text-base
placeholder:text-gray-400
"
/>

{
errors.email &&

<p className="text-red-500 text-sm">

{errors.email}

</p>

}

<input
name="password"
type="password"
placeholder="Password"
value={data.password}
onChange={handleChange}
className="
w-full
p-3
rounded-xl
bg-zinc-800
border
border-zinc-700
outline-none
text-white
text-sm sm:text-base
placeholder:text-gray-400
"
/>

{
errors.password &&

<p className="text-red-500 text-sm">

{errors.password}

</p>

}

<button
onClick={handleSubmit}
className="
w-full
bg-red-600
hover:bg-red-700
p-3
rounded-xl
font-semibold
text-sm sm:text-base
transition
"
>

Signup

</button>


<p className="
text-center
text-sm sm:text-base
text-gray-400
">

Already have an account?

<Link
to="/login"
className="text-red-500 ml-2"
>

Login

</Link>

</p>

</div>

</div>

</div>

)

}

export default Signup