import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./Containers/MainLayout";
// import Home from "./Containers/Home";
// import About from "./Containers/About";
import Signup from "./Containers/Signup";
import Login from "./Containers/Login";
// import NotFound from "./pages/NotFound";


const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        errorElement: <>404 not found</>,
        children: [
            { index: true, element: <Signup /> }, // 👈 ADD THIS
            { path: "signup", element: <Signup /> },
            { path: "login", element: <Login /> },
          ],          
    },
]);


export default router;