import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase'
import React from 'react'

function Buttons({ name , onClick}) {
  return (
    <Button variant='contained' onClick={onClick} >
      {name}
    </Button>
  );
}


export default Buttons
