import { Box, Button, Typography } from '@mui/material'
import React from 'react'

const Users = ({ user, setData }) => {

    function deleteuser(id) {
        setData(prev => prev.filter(el => el.id != id))
    }
  return (
    <Box sx={{ border: '1px solid gray', borderRadius: '10px', padding: '15px', textAlign: 'center' }}>
      <img src={user.image} alt="" width="150" />
      <Typography variant="h5">{user.name}</Typography>
      <Typography variant="h6">{user.status ? "active" : "inactive"}</Typography>
      <Button onClick={()=> deleteuser(user.id)} variant='contained' color='error'>Delete</Button>
    </Box>
  )
}

export default Users