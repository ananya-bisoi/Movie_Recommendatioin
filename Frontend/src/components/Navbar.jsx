import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Navbar() {

  const navigate=useNavigate()

  const [showMenu,setShowMenu]=useState(false)

  const name=localStorage.getItem("name")

  const firstLetter=
  name?.charAt(0).toUpperCase()

  const logout=()=>{

    localStorage.clear()

    navigate("/login")

  }

  return (

    <div className="
      fixed top-0 left-0 w-full z-50
      bg-black/80 backdrop-blur-md
      px-4 sm:px-5 md:px-10
      py-3 sm:py-4
      flex justify-between items-center
    ">

      <h1 className="text-2xl sm:text-3xl font-bold text-red-600">
        NETFLIX
      </h1>

      <div className="flex items-center gap-3 sm:gap-6">

        <p className="
          cursor-pointer
          hover:text-red-500
          text-sm sm:text-base
        ">
          Home
        </p>

        <div className="relative">

          <div
            onClick={()=>setShowMenu(!showMenu)}
            className="
            w-8 h-8
            sm:w-10 sm:h-10
            rounded-full
            bg-red-600
            flex
            justify-center
            items-center
            cursor-pointer
            font-bold
            text-sm sm:text-base
            "
          >

            {firstLetter}

          </div>

          {

            showMenu &&

            <div className="
              absolute right-0 mt-2
              bg-zinc-900
              rounded-lg
              p-2
              w-24 sm:w-28
            ">

              <button
                onClick={logout}
                className="
                  w-full
                  p-2
                  hover:bg-zinc-700
                  rounded
                  text-sm sm:text-base
                "
              >
                Logout
              </button>

            </div>

          }

        </div>

      </div>

    </div>

  )

}

export default Navbar