import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import './css/layout.css';
import './css/arrow.css';
import './css/cover.css';
import logo from './../assets/fundamental_health.svg'

import { useFetch } from '../api/useFetch';

const Home = () => {
    const {data, loading} = useFetch("../../data/homepage.json");
    if(loading)
    return(
      <div>loading</div>
    )
    return (
        <Box className="main-content" sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              News
            </Typography>
            <Button color="inherit">Login</Button>
          </Toolbar>
        </AppBar>
        <Box id="intro" className="intro section-content">
            <Box className="intro-content content">
                <Box className="main-logo float-right">
                    <Box>
                        <img className="logo-large" src={logo} />
                    </Box>
                </Box>
                <Box className="float-right">
            <a data-scroll href="#about" className="bouncing-arrow">
              <i className="fa fa-angle-down fa-6 fa-bounce"></i>
            </a>
          </Box>
        </Box>
        <Box className="divider white-divider">
          <svg width="100%" height="100" viewBox="0 0 100 102" preserveAspectRatio="none">
            <path d="M-10 0 L20 90 L110 0 V100 H0" />
          </svg>
        </Box>
            </Box>
            
      </Box>
    )
}

export default Home;