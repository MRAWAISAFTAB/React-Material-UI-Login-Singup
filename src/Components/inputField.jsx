import React from 'react'
import TextField from '@mui/material/TextField'

const inputField = ({label , type}) => {
  return (
    <TextField id="outlined-basic" variant="outlined" label={label} type={type} sx={{bgcolor:"white"}}></TextField>
  )
}

export default inputField
