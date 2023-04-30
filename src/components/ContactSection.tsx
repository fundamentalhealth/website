import Box from '@mui/material/Box';
import { Button, Card, CardActionArea, CardActions, CardContent, CardHeader, CardMedia, Container, Grid, Link, List, ListItem, ListItemIcon, ListItemText, Paper, Typography } from '@mui/material';
import lobbyImage from './../assets/main-lobby.jpg'
import officeImage from './../assets/outside.jpg'
import { forwardRef } from "react"; 

import PlaceIcon from '@mui/icons-material/Place';
import PhoneIcon from '@mui/icons-material/Phone';
import FaxIcon from '@mui/icons-material/Fax';

import { ContactInfo } from './HomePageProps';
import LightDivider from './Divider/LightDivider';
import ContactUsForm from './ContactUsForm';

interface ContactSectionProps  {
    data: ContactInfo | undefined
}

const ContactSection = forwardRef<HTMLDivElement | null, ContactSectionProps>(
    (
        props, ref
    ) => {
    return (
        <Box ref={ref}>  
        <Box sx={{backgroundColor: 'white'}}>
            <Container maxWidth={'lg'}>
                <Grid container spacing={2}>
                    <Grid item md={6} sm={12}>
                        <Paper elevation={0}>
                            <Box component='img' src={officeImage} sx={{width:'100%'}} />
                        </Paper>
                    </Grid>
                    <Grid item md={6} sm={12}>

                        <Card>
                            <CardHeader title="Contact us" sx={{textAlign: 'left'}}>
                                
                            </CardHeader>
                            <CardMedia
                                component='iframe'
                                src={props.data?.mapUrl}
                            >
                            </CardMedia>
                            <CardContent>
                                <List dense={true}>
                                    <ListItem>
                                        <ListItemIcon>
                                            <PlaceIcon></PlaceIcon>
                                        </ListItemIcon>
                                        <ListItemText 
                                            primary={props.data?.addressLineOne +", "+props.data?.addressLineTwo}
                                            secondary={props.data?.city + ", " + props.data?.state + " " +props.data?.zip}
                                        >
                                        </ListItemText>
                                    </ListItem>
                                    <ListItem>
                                        <ListItemIcon>
                                            <PhoneIcon></PhoneIcon>
                                        </ListItemIcon>
                                        <ListItemText primary={props.data?.phone}>
                                        </ListItemText>
                                    </ListItem>
                                    <ListItem>
                                        <ListItemIcon>
                                            <FaxIcon></FaxIcon>
                                        </ListItemIcon>
                                        <ListItemText primary={props.data?.fax}>
                                        </ListItemText>
                                    </ListItem>
                                </List>
                            </CardContent>
                            <CardActions>
                                <Link href={'tel:'+props.data?.phone}><Button>Call us</Button></Link>
                                <Link href={props.data?.openMapUrl} target='_blank'><Button>Open Google Maps</Button></Link>
                            </CardActions>
                        </Card>
                    </Grid>
                    <Grid item sm={6}>
                        <ContactUsForm></ContactUsForm>
                    </Grid>
                    <Grid item sm={6}>
                        <Box component='img' src={lobbyImage} sx={{width: "100%"}} />
                    </Grid>
                </Grid>
            </Container>
        </Box>
        <Box sx={{backgroundColor: 'white'}}>
            <LightDivider position={{}}></LightDivider>
        </Box>
    </Box>
    )})

export default ContactSection;