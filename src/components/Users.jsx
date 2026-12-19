import { Box, Button, Typography } from '@mui/material'
import React, { useState } from 'react'
import EditDialog from '../components/Editdialog'

const Users = ({ user, setData }) => {
  const [editOpen, setEditOpen] = useState(false)

  function deleteuser(id) {
    setData(prev => prev.filter(el => el.id != id))
  }

  return (
    <Box sx={{ border: '1px solid gray', borderRadius: '10px', padding: '15px', textAlign: 'center' }}>
      <img src={user.image} alt="" width="150" />
      <Typography variant="h5">{user.name}</Typography>
      <Typography variant="h6">{user.status ? "active" : "inactive"}</Typography>
      <Box sx={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '10px' }}>
        <Button onClick={() => setEditOpen(true)} variant='contained' color='primary'>Edit</Button>
        <Button onClick={() => deleteuser(user.id)} variant='contained' color='error'>Delete</Button>
      </Box>
      <EditDialog user={user} editOpen={editOpen} setEditOpen={setEditOpen} setData={setData} />
    </Box>
  )
}

export default Users