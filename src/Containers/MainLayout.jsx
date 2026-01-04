import { NavLink, Outlet } from "react-router-dom";


const MainLayout = () => {
    return (
        <div>
            <nav style={{ display: "flex", gap: "16px", marginBottom: "20px" }}>
                {/* <NavLink to="/Signup">Singup</NavLink>
                <NavLink to="/Login">Login</NavLink> */}
            </nav>


            <Outlet />
        </div>
    );
};


export default MainLayout;