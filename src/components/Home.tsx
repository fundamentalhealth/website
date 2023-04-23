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
import { Hidden } from '@mui/material';

import logo from './../assets/fundamental_health.svg'
import waitingRoom from './../assets/waiting-room.jpg'
import providerImage from './../assets/marisa.jpg'
import backgroundImage from './../assets/pebbles_comp.jpg'
import officeLeaves from './../assets/office-leaves.jpg'


import Divider from './Divider';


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
        
    <Box>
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
                About
                </Link>
                <Link
                variant="button"
                color="text.primary"
                href="#"
                sx={{ my: 1, mx: 1.5 }}
                >
                Provider Info
                </Link>
                <Link
                variant="button"
                color="text.primary"
                href="#"
                sx={{ my: 1, mx: 1.5 }}
                >
                Services
                </Link>
                <Link
                variant="button"
                color="text.primary"
                href="#"
                sx={{ my: 1, mx: 1.5 }}
                >
                Testimonials
                </Link>
                <Link
                variant="button"
                color="text.primary"
                href="#"
                sx={{ my: 1, mx: 1.5 }}
                >
                Contact
                </Link>
            </nav>
            </Toolbar>
        </AppBar>
        <Box sx={{
                width: '100vw',
                height: '100vh',
                position: 'relative'
        }}>


            <Box  sx=
                {{ 
                    ...HomeStyles,
                    position: 'absolute',
                    bottom: '0px',
                    paddingBottom: '200px',
                    zIndex: 1,
                    backgroundImage: `url(${backgroundImage})`,
                    width: '100%',
                    height: '100%'
                }}>
                    <Box sx={{
                        width: '100%',
                        height: '100%',
                        paddingTop: '100px',
                        zIndex: 2,
                        position: 'relative',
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
            </Box>
            <Divider color="white" direction="left" absolute={true}></Divider>
        </Box>
        <Box sx={{backgroundColor: 'white'}}>
            <Container maxWidth={'lg'}>
                <Grid container spacing={2}>

                    <Grid item md={8} sm={6} order={{ xs: 2, sm: 1 }}>
                        <Typography align='left' variant='h4'>{data?.intro.title}</Typography>
                        <Typography align='left'>{data?.intro.statement}</Typography>
                        
                    </Grid>
                    <Grid item md={4} sm={6} order={{ xs: 1, sm: 2 }}>
                        <Box component='img' src={waitingRoom} sx={{width: "100%"}} />
                    </Grid>
                </Grid>
            </Container>
        </Box>
        <Box sx={{backgroundColor: 'white'}}>
            <Divider color="grey" direction="right" absolute={false}></Divider>
        </Box>
        <Box sx={{backgroundColor: '#f5f5f5'}}>
            <Container maxWidth={'lg'}>
                <Grid container spacing={2}>
                    <Grid item md={4} sm={6}>
                        <Box component='img' src={providerImage} sx={{width: "100%"}} />
                    </Grid>
                    <Grid item md={8} sm={6}>
                        <Typography align='left' variant='h4'>{data?.provider.title}</Typography>
                        <Typography align='left'>{data?.provider.statement}</Typography>
                    </Grid>
                </Grid>
            </Container>
        </Box>
        <Box sx={{backgroundColor: '#f5f5f5'}}>
            <Divider color="white" direction="left" absolute={false}></Divider>
        </Box>
        <Box sx={{backgroundColor: 'white'}}>
            <Container maxWidth={'lg'}>
                <Grid container spacing={2}>
                    <Grid item md={8} sm={6} order={{ xs: 2, sm: 1 }}>
                        <Typography align='left' variant='h4'>{data?.services.title}</Typography>
                        { data?.services.servicesOffered.map((value, index)=>{
                            return (<Box><br /><Typography align='left'>{value}</Typography></Box>)
                        })}
                    </Grid>
                    <Grid item md={4} sm={6} order={{ xs: 1, sm: 2 }}>
                        <Box component='img' src={officeLeaves} sx={{width: "100%"}} />
                    </Grid>
                </Grid>
            </Container>
        </Box>
        <Box sx={{backgroundColor: 'white'}}>
            <Divider color="grey" direction="right" absolute={false}></Divider>
        </Box>
        <Box sx={{backgroundColor: '#f5f5f5'}}>
            <Container maxWidth={'lg'}>
                <Grid container spacing={2} rowSpacing={3}>
                    <Grid item xs={12}>
                        <Typography align='left' variant='h4'>{data?.testimonials.title}</Typography>
                    </Grid>
                        { data?.testimonials.details.map((value, index)=>{
                            if(data.testimonials.details.length % 2!=0)
                                if(data.testimonials.details.length == index+1)
                                {
                                    return (
                                        <Grid container>
                                            <Grid md={3} />
                                            <Grid md={6} item>
                                                <Typography align='left' key={index}>{value.statement}</Typography>
                                                <Typography align='left' variant='subtitle1'>- {value.attribute}</Typography>
                                            </Grid>
                                        </Grid>
                                    )
                                }
                            else
                                return (
                                    <Grid item md={6}>
                                        <Typography align='left' key={index}>{value.statement}</Typography>
                                        <Typography align='left' variant='subtitle1'>- {value.attribute}</Typography>
                                    </Grid>
                                )
                        })}
                </Grid>
            </Container>
        </Box>
        <Box sx={{backgroundColor: '#f5f5f5'}}>
            <Divider color="white" direction="left" absolute={false}></Divider>
        </Box>
    </Box>

    )
}

export default Home;