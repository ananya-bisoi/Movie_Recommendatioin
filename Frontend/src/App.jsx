import Home from "./pages/Home"
import { Navigate } from "react-router-dom"

function App() {

  const token=localStorage.getItem(
    "token"
  )

  return(

    <>

      {

        token ?

        (

          <Home/>

        )

        :

        (

          <Navigate
            to="/login"
          />

        )

      }

    </>

  )

}

export default App