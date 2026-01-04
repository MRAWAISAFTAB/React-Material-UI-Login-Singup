import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import React from 'react'
import Input from '../../Components/inputField'
import { Link } from "react-router-dom";
import Typography from '@mui/material/Typography';
// import { useNavigate } from "react-router-dom";
import Box from '@mui/material/Box';
import Buttons from '../../Components/Buttons';



const Login = () => {
    
  return (
    <Paper sx={{width : "23%", p : '20px',margin: 'auto',bgcolor: "grey.300", textAlign:"center",mt:"40px", height:"430px"}}>
        <Stack sx={{gap:"15px",mt:"0px"}}>
          <Typography variant='h3'>Login</Typography>
            <Input type='email' label = "Email"></Input>
            <Input type='password' label = "Password"></Input>
            <p style={{display:"flex" ,flexDirection:"start" }}>forgot Password?</p>
            <Buttons  name = "Login"></Buttons>
            <Box sx={{display:"flex" ,flexDirection:"column-reverse",  height: "100px" }}>
            <p>Don't have an Account? <Link to="/signup">Signup</Link> </p>
            </Box>
        </Stack>
    </Paper>
  )
}

export default Login
