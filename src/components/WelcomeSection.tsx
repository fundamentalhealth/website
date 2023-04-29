import Box from '@mui/material/Box';
import { Container, Grid, Typography } from '@mui/material';
import waitingRoom from './../assets/waiting-room.jpg'
import { forwardRef } from "react"; 

import { Main } from './HomePageProps';
import DarkDivider from './Divider/DarkDivider';


const WelcomeSection = forwardRef<HTMLDivElement | null, Main | undefined>(
    (
        welcomeProps, ref
    ) => {
    return (
        <Box ref={ref}>
        <Box sx={{backgroundColor: 'white'}}>
        <Container maxWidth={'lg'}>
            <Grid container spacing={2}>

                <Grid item md={8} sm={6} order={{ xs: 2, sm: 1 }}>
                    <Typography align='left' variant='h4'>{welcomeProps?.title}</Typography>
                    <Typography align='left'>{welcomeProps?.statement}</Typography>
                    
                </Grid>
                <Grid item md={4} sm={6} order={{ xs: 1, sm: 2 }}>
                    <Box component='img' src={waitingRoom} sx={{width: "100%"}} />
                </Grid>
            </Grid>
        </Container>
    </Box>
    <Box sx={{backgroundColor: 'white'}}>
        <DarkDivider position={{}}></DarkDivider>
    </Box>
    </Box>
    )});

export default WelcomeSection;