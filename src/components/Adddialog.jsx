import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material'
import React from 'react'

const Adddialog = ({addOpen,setAddOpen,setData}) => {
    function addUser(e) {
        e.preventDefault()
        let newUser={
            id:Date.now(),
            name:e.target.name.value,
            image: e.target.image.value,
            status:e.target.status.value =='true'
        }
        setData(prev=>[...prev,newUser])
        setAddOpen(false)
    }
  return (
    <Dialog open={addOpen} onClose={()=>setAddOpen(false)}>
        <DialogTitle>
            <Typography>Add User</Typography>
        </DialogTitle>
        <form onSubmit={(e)=>addUser(e)}>
        <DialogContent>
         <input type="text" name='image' placeholder='enter an img url' /> 
         <input type="text" name='name' placeholder='enter name' />
         <select name="status">
          <option value="true">Active</option>    
          <option value="false">inActive</option>    
        </select>   
        </DialogContent>
        <DialogActions>
         <Button type='submit' variant='outlined'>Add</Button>    
        </DialogActions>    
        </form>
    </Dialog>
  )
}

export default Adddialog
