import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import CssBaseline from '@mui/material/CssBaseline';
import Grid from '@mui/material/Grid';
import StarIcon from '@mui/icons-material/StarBorder';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import GlobalStyles from '@mui/material/GlobalStyles';
import Container from '@mui/material/Container';
import './css/layout.css';
import './css/arrow.css';

import logo from './../assets/fundamental_health.svg'
import waitingRoom from './../assets/waiting-room.jpg'

import HomeStyles from './Home.styles';

import { useFetch } from '../api/useFetch';
import { width } from '@mui/system';

const Home = () => {
    const {data, loading} = useFetch("../../data/homepage.json");
    if(loading)
    return(
      <div>loading</div>
    )
    return (
        
    <Box className="main-content" sx={{ flexGrow: 1 }}>
        <GlobalStyles styles={{ ul: { margin: 0, padding: 0, listStyle: 'none' } }} />
        <CssBaseline />
        <AppBar
            position="static"
            color="default"
            elevation={0}
            sx={{ borderBottom: (theme) => `1px solid ${theme.palette.divider}`, textAlign:'left' }}
        >
            <Toolbar sx={{ flexWrap: 'wrap' }}>
            <Typography variant="h6" color="inherit" noWrap sx={{ flexGrow: 1 }}>
                {data?.contactInfo.companyShortName}
            </Typography>
            <nav>
                <Link
                variant="button"
                color="text.primary"
                href="#"
                sx={{ my: 1, mx: 1.5 }}
                >
                Features
                </Link>
                <Link
                variant="button"
                color="text.primary"
                href="#"
                sx={{ my: 1, mx: 1.5 }}
                >
                Enterprise
                </Link>
                <Link
                variant="button"
                color="text.primary"
                href="#"
                sx={{ my: 1, mx: 1.5 }}
                >
                Support
                </Link>
            </nav>
            </Toolbar>
        </AppBar>
        <Box sx={ HomeStyles }>
            <Box sx={{
                width: '100%',
                height: '100%',
                paddingTop: '100px',
                zIndex: 2,
                position: 'relative',
                verticalAlign: 'center'
            }}>
                <Box sx={{
                        paddingRight: '0px',
                        float: 'right',
                        marginRight: '20px'
                    }}>
                    <Box>
                        <img style={{width:'350px', paddingRight: '0'}} src={logo} />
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
        <Box id="about" className="about section-content">
            <Box className="container about-content">
                <Box className="row ">

                    <Box className="col-sm-8 order-2 order-sm-1 ">
                    
                    <h2>{data?.contactInfo.companyShortName}</h2>
                    <p>{data?.intro.introStatement}</p>
                    </Box>
                    <Box className="col-sm-4 order-1 order-sm-2" >
                        <img src={waitingRoom} style={{width: "100%"}} />
                    </Box>
                </Box>
                <Box className="divider grey-divider">
                    <svg width="100%" height="100" viewBox="0 0 100 102" preserveAspectRatio="none">
                        <path d="M-10 0 L80 90 L110 0 V100 H0" />
                    </svg>
                </Box>
            </Box>
        </Box>
    </Box>
    )
}

export default Home;