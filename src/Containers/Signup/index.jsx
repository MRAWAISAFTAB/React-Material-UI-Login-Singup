import Input from '../../Components/inputField';
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import React from 'react'
import Buttons from '../../Components/Buttons';
import { useNavigate } from "react-router-dom";



const Signup = () => {
    const navigate = useNavigate();
  
    const goToLogin = () => {
      navigate("/login");
    };
     return (
    <Paper elevation={10} sx={{width : "23%", p : '20px',margin: 'auto',bgcolor: "grey.300", textAlign:"center",mt:"40px", height:"430px"}}>
      <Stack sx={{ gap:"20px",mt:"0px"}}>
        <Typography variant='h3'>
          Signup
        </Typography>
        <Input type='text' label= "First Name"></Input>
        <Input type='text' label= "Last Name"></Input>
        <Input type='email' label= "Email"></Input>
        <Input type='password' label= "Password"></Input>
        <Buttons onClick={goToLogin}  name = "Submit"></Buttons>
      </Stack>
    </Paper>
  )
}

export default Signup;
