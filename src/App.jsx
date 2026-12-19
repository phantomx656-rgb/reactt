import { Box, Button, MenuItem, Select, TextField } from '@mui/material'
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
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [addOpen, setAddOpen] = useState(false)

  const searched = data.filter(el =>
    el.name.toLowerCase().includes(search.toLowerCase())
  )

  const filtered = searched.filter(el =>
    statusFilter === 'all' || String(el.status) === statusFilter
  )

  return (
    <Box sx={{ padding: '20px' }}>
      <Box sx={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
        <TextField
          size="small"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Select
          size="small"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <MenuItem value="all">All</MenuItem>
          <MenuItem value="true">Active</MenuItem>
          <MenuItem value="false">inActive</MenuItem>
        </Select>
        <Button variant="contained" onClick={() => setAddOpen(true)}>Add user</Button>
      </Box>

      <Box sx={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {filtered.map((el) => {
          return <Users key={el.id} user={el} setData={setData} />
        })}
      </Box>

      <Adddialog addOpen={addOpen} setAddOpen={setAddOpen} setData={setData} />
    </Box>
  )
}

export default App