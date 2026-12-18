import { Box, Button } from '@mui/material'
import React, { useState } from 'react'
import Users from './components/Users'
import Adddialog from './components/Adddialog'

const App = () => {
  const [data, setData] = useState([
    {
      id: 1,
      name: "Musab",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBB4LQTn0vRq4ydPLp-uTj_lEUHOHYWUU18JlCq5KuMw&s=10",
      status: false
    },
    {
      id: 2,
      name: "Musabjon",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBB4LQTn0vRq4ydPLp-uTj_lEUHOHYWUU18JlCq5KuMw&s=10",
      status: true
    },
  ])

  let [addOpen,setAddOpen]=useState(false)

  return (
    <>
    <Button variant='contained' onClick={()=>setAddOpen(true)}>Add user</Button>
    <Box sx={{ display: 'flex', gap: '20px', flexWrap: 'wrap', padding: '20px' }}>
      {data && data.map((el) => {
        return <Users key={el.id} user={el} setData={setData} />
      })}
    </Box>
    <Adddialog addOpen={addOpen} setAddOpen={setAddOpen} setData={setData}/>
    </>
  )
}

export default App