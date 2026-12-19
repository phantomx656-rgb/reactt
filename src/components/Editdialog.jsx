import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material'
import React from 'react'

const EditDialog = ({ user, editOpen, setEditOpen, setData }) => {
  function editUser(e) {
    e.preventDefault()
    let updatedUser = {
      ...user,
      name: e.target.name.value,
      image: e.target.image.value,
      status: e.target.status.value == 'true'
    }
    setData(prev => prev.map(el => el.id === user.id ? updatedUser : el))
    setEditOpen(false)
  }

  return (
    <Dialog open={editOpen} onClose={() => setEditOpen(false)}>
      <DialogTitle>
        <Typography>Edit User</Typography>
      </DialogTitle>
      <form onSubmit={(e) => editUser(e)}>
        <DialogContent>
          <input type="text" name='image' defaultValue={user.image} placeholder='enter an img url' />
          <input type="text" name='name' defaultValue={user.name} placeholder='enter name' />
          <select name="status" defaultValue={String(user.status)}>
            <option value="true">Active</option>
            <option value="false">inActive</option>
          </select>
        </DialogContent>
        <DialogActions>
          <Button type='submit' variant='outlined'>Save</Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}

export default EditDialog