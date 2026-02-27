import { AppBar, Button, Toolbar, Typography, Box } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <AppBar 
      position="fixed"   // Fix at top
      sx={{ 
        background: '#04381f',
        height: '55px',
        justifyContent: 'center'
      }}
    >
      <Toolbar 
        sx={{ 
          minHeight: '55px !important',
          display: 'flex',
          alignItems: 'center'
        }}
      >

        {/* Left Side */}
        <Typography 
          variant="h6" 
          sx={{ fontWeight: 500 }}
        >
          Expense Tracker
        </Typography>

        {/* Space Between */}
        <Box sx={{ flexGrow: 1 }} />

        {/* Right Side Buttons */}
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Link to="/" style={{ textDecoration: "none" }}>
            <Button 
              size="small"
              variant="contained"
              sx={{ backgroundColor: "white", color: "black" }}
            >
              Home
            </Button>
          </Link>

          <Link to="/expense" style={{ textDecoration: "none" }}>
            <Button 
              size="small"
              variant="contained"
              sx={{ backgroundColor: "white", color: "black" }}
            >
              Add
            </Button>
          </Link>

          <Link to="/dashboard" style={{ textDecoration: "none" }}>
            <Button 
              size="small"
              variant="contained"
              sx={{ backgroundColor: "white", color: "black" }}
            >
              View
            </Button>
          </Link>
        </Box>

      </Toolbar>
    </AppBar>
  )
}

export default Navbar