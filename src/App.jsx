import React from 'react'
import router from "./Router"; // 👈 add this
import { RouterProvider } from "react-router-dom";




const App = () => {
  return (
    <>
    {/* <Signup /> */}
    {/* <Login /> */}
    <RouterProvider router={router} />
    </>
  )
}

export default App
