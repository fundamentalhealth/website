import Box from '@mui/material/Box';
import { Container, Grid, Typography } from '@mui/material';
import providerImage from './../assets/marisa.jpg'

import { Testimonials } from './HomePageProps';
import LightDivider from './Divider/LightDivider';

const TestimonialSection = ({testimonials} : {testimonials: Testimonials | undefined}) => {
    return (
    <Box>
        <Box sx={{backgroundColor: '#f5f5f5'}}>
            <Container maxWidth={'lg'}>
                <Grid container spacing={2} rowSpacing={3}>
                    <Grid item xs={12}>
                        <Typography align='left' variant='h4'>{testimonials?.title}</Typography>
                    </Grid>
                    { testimonials?.details.map((value, index)=>{
                        if(testimonials?.details.length % 2!=0)
                            if(testimonials?.details.length == index+1)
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
            <LightDivider position={{}}></LightDivider>
        </Box>
    </Box>
    )};

export default TestimonialSection;