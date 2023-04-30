import Box from '@mui/material/Box';
import { Container, Grid, Typography } from '@mui/material';

const Footer = ({}: {}) => {
    return (
        <Box sx={{backgroundColor: '#f5f5f5'}}>
            <Container maxWidth={'lg'}>
                <Grid container spacing={2}>
                    <Grid item md={4} sm={6}>
                        <Box component='span'>
                            <Typography sx={{paddingBottom:'50px'}}>© Copyright 2021, FundaMental Health PLLC</Typography>
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    )};

export default Footer;