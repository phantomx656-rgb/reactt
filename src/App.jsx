import React from 'react'
import { Button, Stack, Typography, Card, CardContent } from '@mui/material'
import { FaSquareInstagram } from 'react-icons/fa6'
import { AiFillAudio } from 'react-icons/ai'
import { TiInfoLargeOutline } from 'react-icons/ti'

const App = () => {
  return (
    <Stack spacing={3} sx={{ maxWidth: 500, margin: '40px auto' }}>
      <Typography variant="h4">Иконкаҳо</Typography>

      <Card>
        <CardContent>
          <Stack direction="row" spacing={3} alignItems="center">
            <FaSquareInstagram size={60} color="red" />
            <AiFillAudio size={60} color="orange" />
            <TiInfoLargeOutline size={60} color="blue" />
          </Stack>
        </CardContent>
      </Card>

      <Stack direction="row" spacing={2}>
        <Button variant="contained" color="error" startIcon={<FaSquareInstagram />}>
          Instagram
        </Button>
        <Button variant="contained" color="warning" startIcon={<AiFillAudio />}>
          Аудио
        </Button>
        <Button variant="outlined" color="primary" startIcon={<TiInfoLargeOutline />}>
          Маълумот
        </Button>
      </Stack>
    </Stack>
  )
}

export default App