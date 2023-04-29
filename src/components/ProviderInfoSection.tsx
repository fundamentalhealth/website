import Box from '@mui/material/Box';
import { Container, Grid, Typography } from '@mui/material';
import providerImage from './../assets/marisa.jpg'
import { forwardRef } from "react"; 

import { Main } from './HomePageProps';
import LightDivider from './Divider/LightDivider';

const ProviderInfoSection = forwardRef<HTMLDivElement | null, Main | undefined>(
    (
        info, ref
    ) => {
    return (
        <Box ref={ref}>
        <Box sx={{backgroundColor: '#f5f5f5'}}>
            <Container maxWidth={'lg'}>
                <Grid container spacing={2}>
                    <Grid item md={4} sm={6}>
                        <Box component='img' src={providerImage} sx={{width: "100%"}} />
                    </Grid>
                    <Grid item md={8} sm={6}>
                        <Typography align='left' variant='h4'>{info?.title}</Typography>
                        <Typography align='left'>{info?.statement}</Typography>
                    </Grid>
                </Grid>
            </Container>
        </Box>
        <Box sx={{backgroundColor: '#f5f5f5'}}>
            <LightDivider position={{}}></LightDivider>
        </Box>
    </Box>
    )})

export default ProviderInfoSection;