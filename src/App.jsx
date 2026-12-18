import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Card from '@mui/material/Card'
import CardMedia from '@mui/material/CardMedia'
import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
import React from 'react'
import { IoCarSport, IoSpeedometer, IoCart } from 'react-icons/io5'
import { FaInstagram, FaTelegramPlane, FaPhoneAlt, FaCrown } from 'react-icons/fa'
import { BsLightningChargeFill } from 'react-icons/bs'

const cars = [
  { id: 1, name: 'Bugatti Chiron', cat: 'Hypercar', price: '$3,200,000', power: '1500 HP', speed: '420 km/h', img: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=900' },
  { id: 2, name: 'Rolls-Royce Phantom', cat: 'Luxury', price: '$550,000', power: '563 HP', speed: '250 km/h', img: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=900' },
  { id: 3, name: 'Ferrari SF90', cat: 'Supercar', price: '$625,000', power: '1000 HP', speed: '340 km/h', img: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=900' },
  { id: 4, name: 'Lamborghini Aventador', cat: 'Supercar', price: '$500,000', power: '770 HP', speed: '350 km/h', img: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=900' },
  { id: 5, name: 'Mercedes-Maybach S680', cat: 'Luxury', price: '$230,000', power: '621 HP', speed: '250 km/h', img: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=900' },
  { id: 6, name: 'Porsche 911 GT3', cat: 'Sport', price: '$190,000', power: '502 HP', speed: '318 km/h', img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900' },
  { id: 7, name: 'McLaren 720S', cat: 'Supercar', price: '$300,000', power: '710 HP', speed: '341 km/h', img: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=900' },
  { id: 8, name: 'Aston Martin DB12', cat: 'Sport', price: '$245,000', power: '671 HP', speed: '325 km/h', img: 'https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?w=900' },
  { id: 9, name: 'Bentley Continental GT', cat: 'Luxury', price: '$300,000', power: '650 HP', speed: '333 km/h', img: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=900' },
  { id: 10, name: 'Koenigsegg Jesko', cat: 'Hypercar', price: '$3,000,000', power: '1600 HP', speed: '480 km/h', img: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=900' },
  { id: 11, name: 'Pagani Huayra', cat: 'Hypercar', price: '$2,600,000', power: '730 HP', speed: '370 km/h', img: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=900' },
  { id: 12, name: 'Rolls-Royce Cullinan', cat: 'Luxury', price: '$400,000', power: '563 HP', speed: '250 km/h', img: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=900' },
  { id: 13, name: 'Lamborghini Revuelto', cat: 'Supercar', price: '$600,000', power: '1015 HP', speed: '350 km/h', img: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900' },
  { id: 14, name: 'Bugatti Veyron', cat: 'Hypercar', price: '$1,900,000', power: '1001 HP', speed: '408 km/h' },
  { id: 15, name: 'Bugatti Divo', cat: 'Hypercar', price: '$5,800,000', power: '1500 HP', speed: '380 km/h' },
  { id: 16, name: 'Bugatti Bolide', cat: 'Hypercar', price: '$4,700,000', power: '1825 HP', speed: '500 km/h' },
  { id: 17, name: 'Ferrari LaFerrari', cat: 'Hypercar', price: '$1,400,000', power: '949 HP', speed: '350 km/h' },
  { id: 18, name: 'Ferrari 812 Superfast', cat: 'Supercar', price: '$400,000', power: '789 HP', speed: '340 km/h' },
  { id: 19, name: 'Ferrari Daytona SP3', cat: 'Hypercar', price: '$2,250,000', power: '829 HP', speed: '340 km/h' },
  { id: 20, name: 'Ferrari 296 GTB', cat: 'Supercar', price: '$320,000', power: '819 HP', speed: '330 km/h' },
  { id: 21, name: 'Ferrari Purosangue', cat: 'Luxury', price: '$400,000', power: '715 HP', speed: '310 km/h' },
  { id: 22, name: 'Lamborghini Huracan Tecnica', cat: 'Supercar', price: '$240,000', power: '631 HP', speed: '325 km/h' },
  { id: 23, name: 'Lamborghini Urus Performante', cat: 'Luxury', price: '$270,000', power: '657 HP', speed: '306 km/h' },
  { id: 24, name: 'Lamborghini Sian', cat: 'Hypercar', price: '$3,600,000', power: '808 HP', speed: '350 km/h' },
  { id: 25, name: 'Lamborghini Veneno', cat: 'Hypercar', price: '$4,500,000', power: '740 HP', speed: '355 km/h' },
  { id: 26, name: 'McLaren P1', cat: 'Hypercar', price: '$1,150,000', power: '903 HP', speed: '350 km/h' },
  { id: 27, name: 'McLaren Senna', cat: 'Hypercar', price: '$1,000,000', power: '789 HP', speed: '340 km/h' },
  { id: 28, name: 'McLaren Artura', cat: 'Supercar', price: '$240,000', power: '671 HP', speed: '330 km/h' },
  { id: 29, name: 'McLaren Speedtail', cat: 'Hypercar', price: '$2,250,000', power: '1036 HP', speed: '403 km/h' },
  { id: 30, name: 'Porsche 918 Spyder', cat: 'Hypercar', price: '$845,000', power: '887 HP', speed: '345 km/h' },
  { id: 31, name: 'Porsche 911 Turbo S', cat: 'Sport', price: '$230,000', power: '640 HP', speed: '330 km/h' },
  { id: 32, name: 'Porsche Taycan Turbo S', cat: 'Sport', price: '$190,000', power: '750 HP', speed: '260 km/h' },
  { id: 33, name: 'Porsche Panamera Turbo S', cat: 'Luxury', price: '$200,000', power: '630 HP', speed: '315 km/h' },
  { id: 34, name: 'Aston Martin Valkyrie', cat: 'Hypercar', price: '$3,000,000', power: '1160 HP', speed: '350 km/h' },
  { id: 35, name: 'Aston Martin Vantage', cat: 'Sport', price: '$150,000', power: '656 HP', speed: '325 km/h' },
  { id: 36, name: 'Aston Martin DBS Superleggera', cat: 'Sport', price: '$320,000', power: '715 HP', speed: '340 km/h' },
  { id: 37, name: 'Bentley Bentayga', cat: 'Luxury', price: '$230,000', power: '600 HP', speed: '301 km/h' },
  { id: 38, name: 'Bentley Flying Spur', cat: 'Luxury', price: '$250,000', power: '626 HP', speed: '333 km/h' },
  { id: 39, name: 'Bentley Mulliner Batur', cat: 'Luxury', price: '$2,000,000', power: '730 HP', speed: '330 km/h' },
  { id: 40, name: 'Rolls-Royce Spectre', cat: 'Luxury', price: '$420,000', power: '577 HP', speed: '250 km/h' },
  { id: 41, name: 'Rolls-Royce Ghost', cat: 'Luxury', price: '$350,000', power: '563 HP', speed: '250 km/h' },
  { id: 42, name: 'Rolls-Royce Boat Tail', cat: 'Luxury', price: '$28,000,000', power: '563 HP', speed: '250 km/h' },
  { id: 43, name: 'Mercedes-AMG GT Black Series', cat: 'Sport', price: '$390,000', power: '720 HP', speed: '325 km/h' },
  { id: 44, name: 'Mercedes-AMG One', cat: 'Hypercar', price: '$2,700,000', power: '1049 HP', speed: '352 km/h' },
  { id: 45, name: 'Mercedes G63 AMG', cat: 'Luxury', price: '$180,000', power: '577 HP', speed: '220 km/h' },
  { id: 46, name: 'Mercedes SLR McLaren', cat: 'Sport', price: '$500,000', power: '626 HP', speed: '334 km/h' },
  { id: 47, name: 'Maserati MC20', cat: 'Supercar', price: '$215,000', power: '621 HP', speed: '325 km/h' },
  { id: 48, name: 'Maserati GranTurismo Trofeo', cat: 'Sport', price: '$200,000', power: '550 HP', speed: '320 km/h' },
  { id: 49, name: 'Lotus Evija', cat: 'Hypercar', price: '$2,200,000', power: '2011 HP', speed: '320 km/h' },
  { id: 50, name: 'Lotus Emira', cat: 'Sport', price: '$100,000', power: '400 HP', speed: '290 km/h' },
  { id: 51, name: 'Rimac Nevera', cat: 'Hypercar', price: '$2,400,000', power: '1914 HP', speed: '412 km/h' },
  { id: 52, name: 'Koenigsegg Regera', cat: 'Hypercar', price: '$1,900,000', power: '1500 HP', speed: '410 km/h' },
  { id: 53, name: 'Koenigsegg Gemera', cat: 'Hypercar', price: '$1,700,000', power: '1700 HP', speed: '400 km/h' },
  { id: 54, name: 'Pagani Zonda R', cat: 'Hypercar', price: '$2,200,000', power: '740 HP', speed: '350 km/h' },
  { id: 55, name: 'Pagani Utopia', cat: 'Hypercar', price: '$2,200,000', power: '852 HP', speed: '350 km/h' },
  { id: 56, name: 'SSC Tuatara', cat: 'Hypercar', price: '$1,900,000', power: '1750 HP', speed: '455 km/h' },
  { id: 57, name: 'Hennessey Venom F5', cat: 'Hypercar', price: '$2,100,000', power: '1817 HP', speed: '500 km/h' },
  { id: 58, name: 'Audi R8 V10', cat: 'Supercar', price: '$200,000', power: '602 HP', speed: '331 km/h' },
  { id: 59, name: 'BMW M8 Competition', cat: 'Sport', price: '$140,000', power: '617 HP', speed: '305 km/h' },
  { id: 60, name: 'Tesla Roadster', cat: 'Sport', price: '$200,000', power: '1000 HP', speed: '400 km/h' },
  { id: 61, name: 'Cadillac Escalade-V', cat: 'Luxury', price: '$150,000', power: '682 HP', speed: '240 km/h' },
  { id: 62, name: 'Range Rover SV', cat: 'Luxury', price: '$240,000', power: '606 HP', speed: '250 km/h' },
  { id: 63, name: 'Chevrolet Corvette Z06', cat: 'Sport', price: '$110,000', power: '670 HP', speed: '315 km/h' },
]

const photos = cars.slice(0, 13).map((c) => c.img)

const categories = ['All', 'Cheap', 'Hypercar', 'Supercar', 'Sport', 'Luxury']

const App = () => {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#07070a', color: 'white' }}>
      <Box
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          bgcolor: 'rgba(7,7,10,0.92)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid #2a2410',
          px: { xs: 2, md: 6 },
          py: 2,
        }}
      >
        <Stack direction='row' spacing={2} sx={{ alignItems: 'center' }}>
          <Stack direction='row' spacing={2} sx={{ alignItems: 'center' }}>
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                p: '3px',
                background: 'conic-gradient(from 180deg, #f7e08a, #d4af37, #8a6d1d, #f7e08a, #d4af37, #f7e08a)',
                boxShadow: '0 0 24px rgba(212,175,55,0.55)',
              }}
            >
              <Box
                sx={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'radial-gradient(circle at 30% 30%, #2a2410, #07070a)',
                  color: '#f0cb5a',
                }}
              >
                <IoCarSport size={30} />
              </Box>
            </Box>

            <Box>
              <Typography
                sx={{
                  fontWeight: 900,
                  fontSize: 'clamp(18px, 3vw, 28px)',
                  letterSpacing: '0.18em',
                  lineHeight: 1,
                  background: 'linear-gradient(90deg, #f7e08a, #d4af37, #a98622)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                ELITE MOTORS
              </Typography>
              <Typography
                sx={{
                  mt: 0.6,
                  fontSize: 'clamp(8px, 1.2vw, 11px)',
                  letterSpacing: '0.45em',
                  color: '#8a7a45',
                  fontWeight: 600,
                }}
              >
                LUXURY AUTO GALLERY
              </Typography>
            </Box>
          </Stack>
          <Box sx={{ flexGrow: 1 }} />
          {[FaInstagram, FaTelegramPlane, FaPhoneAlt].map((Icon, i) => (
            <IconButton
              key={i}
              sx={{
                color: '#d4af37',
                transition: 'all 0.25s',
                '&:hover': { bgcolor: 'rgba(212,175,55,0.15)', transform: 'translateY(-2px)' },
                '&:focus-visible': { outline: '2px solid #d4af37', outlineOffset: 3 },
              }}
            >
              <Icon size={22} />
            </IconButton>
          ))}
        </Stack>
      </Box>

      <Box sx={{ px: { xs: 2, md: 6 }, py: 4 }}>
        <Box sx={{ position: 'relative', borderRadius: 4, overflow: 'hidden', mb: 6, height: { xs: 320, md: 440 } }}>
          <Box
            component='img'
            src='https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600'
            alt='Hero'
            sx={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.4)' }}
          />
          <Box sx={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', p: { xs: 3, md: 7 } }}>
            <Stack direction='row' spacing={1} sx={{ alignItems: 'center', mb: 2 }}>
              <FaCrown size={22} color='#d4af37' />
              <Typography sx={{ color: '#d4af37', fontWeight: 700, letterSpacing: 3, fontSize: { xs: 12, md: 16 } }}>
                PREMIUM COLLECTION
              </Typography>
            </Stack>
            <Typography
              variant='h2'
              sx={{ fontWeight: 900, mb: 2, fontSize: { xs: 32, sm: 44, md: 60 }, '@media (max-width:400px)': { fontSize: 26 } }}
            >
              The Most Expensive Cars In The World
            </Typography>
            <Typography variant='body1' component='p' sx={{ color: '#ccc', fontSize: { xs: 15, md: 20 }, maxWidth: 600 }}>
              Speed, luxury and style. Only top cars for those who choose the best.
            </Typography>
          </Box>
        </Box>

        <Stack direction='row' sx={{ mb: 4, gap: 1.5, flexWrap: 'wrap', alignItems: 'center' }}>
          <Typography variant='h5' sx={{ fontWeight: 800, color: '#d4af37', mr: 2 }}>
            Collection
          </Typography>
          {categories.map((c) => (
            <Button
              key={c}
              variant='outlined'
              sx={{
                fontWeight: 700,
                color: 'white',
                borderColor: '#d4af37',
                borderRadius: 10,
                px: 3,
                textTransform: 'none',
                transition: 'all 0.25s',
                '&:hover': { bgcolor: '#d4af37', color: 'black', borderColor: '#d4af37' },
                '&:focus-visible': { outline: '2px solid white', outlineOffset: 2 },
              }}
            >
              {c}
            </Button>
          ))}
          <Box sx={{ flexGrow: 1 }} />
          <Typography sx={{ color: '#888' }}>{cars.length} cars</Typography>
        </Stack>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)', xl: 'repeat(4, 1fr)' },
            gap: 4,
          }}
        >
          {cars.map((car) => (
            <Card
              key={car.id}
              tabIndex={0}
              sx={{
                bgcolor: '#111118',
                color: 'white',
                borderRadius: 4,
                border: '1px solid #3a3318',
                transition: 'all 0.35s',
                '&:hover': { transform: 'translateY(-8px)', borderColor: '#d4af37', boxShadow: '0 16px 40px rgba(212,175,55,0.25)' },
                '&:hover img': { transform: 'scale(1.08)' },
                '&:focus-visible': { outline: '3px solid #d4af37', outlineOffset: 3 },
              }}
            >
              <Box sx={{ overflow: 'hidden', position: 'relative' }}>
                <CardMedia
                  component='img'
                  height='220'
                  image={car.img || photos[(car.id - 1) % photos.length]}
                  alt={car.name}
                  sx={{ transition: 'transform 0.5s' }}
                />
                <Chip
                  label={car.cat}
                  size='small'
                  sx={{ position: 'absolute', top: 12, left: 12, bgcolor: '#d4af37', color: 'black', fontWeight: 800 }}
                />
              </Box>
              <Box sx={{ p: 3 }}>
                <Typography variant='h6' sx={{ fontWeight: 800, mb: 1 }}>
                  {car.name}
                </Typography>
                <Typography variant='h5' sx={{ color: '#d4af37', fontWeight: 900, mb: 2 }}>
                  {car.price}
                </Typography>
                <Stack direction='row' spacing={3} sx={{ mb: 3 }}>
                  <Stack direction='row' spacing={1} sx={{ alignItems: 'center' }}>
                    <BsLightningChargeFill size={18} color='#d4af37' />
                    <Typography sx={{ fontWeight: 700, fontSize: 14 }}>{car.power}</Typography>
                  </Stack>
                  <Stack direction='row' spacing={1} sx={{ alignItems: 'center' }}>
                    <IoSpeedometer size={20} color='#d4af37' />
                    <Typography sx={{ fontWeight: 700, fontSize: 14 }}>{car.speed}</Typography>
                  </Stack>
                </Stack>
                <Button
                  fullWidth
                  variant='contained'
                  startIcon={<IoCart />}
                  sx={{
                    bgcolor: '#d4af37',
                    color: 'black',
                    fontWeight: 800,
                    borderRadius: 10,
                    py: 1.2,
                    transition: 'all 0.25s',
                    '&:hover': { bgcolor: '#f0cb5a', boxShadow: '0 6px 20px rgba(212,175,55,0.4)' },
                    '&:active': { transform: 'scale(0.97)' },
                    '&:focus-visible': { outline: '3px solid white', outlineOffset: 2 },
                  }}
                >
                  Buy now
                </Button>
              </Box>
            </Card>
          ))}
        </Box>
      </Box>

      <Box sx={{ borderTop: '1px solid #2a2410', mt: 6, py: 4, textAlign: 'center', color: '#777' }}>
        <Typography>© 2026 ELITE MOTORS. All rights reserved.</Typography>
      </Box>
    </Box>
  )
}

export default App