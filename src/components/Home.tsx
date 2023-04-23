import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import GlobalStyles from '@mui/material/GlobalStyles';
import Container from '@mui/material/Container';
import './css/layout.css';
import './css/arrow.css';

import logo from './../assets/fundamental_health.svg'

import backgroundImage from './../assets/pebbles_comp.jpg'


import Arrow from './BouncingArrow';
import AppNavigation from './AppNavigation';

import HomeStyles from './Home.styles';

import { useFetch } from '../api/useFetch';
import WelcomeSection from './WelcomeSection';
import LightDivider from './Divider/LightDivider';
import ProviderInfoSection from './ProviderInfoSection';
import ServicesOfferedSection from './ServicesOfferedSection';
import TestimonialSection from './TestimonailSection';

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
        <AppNavigation title={data?.contactInfo.companyShortName}></AppNavigation>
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

            </Box>
            <Box sx={{
                                filter: 'brightness(100%)', 
                                position:'absolute',
                                top: '80px',
                                right: '20px',
                                zIndex: '100'
                            }}>
                                
                                <Box component='img' sx={{width:'350px', paddingRight: '0'}} src={logo} />
                                <Arrow></Arrow>
                            </Box>
            <LightDivider position={{position: "absoute"}}></LightDivider>
        </Box>
        <WelcomeSection intro={data?.intro}></WelcomeSection>
        <ProviderInfoSection info={data?.provider}></ProviderInfoSection>
        <ServicesOfferedSection services={data?.services}></ServicesOfferedSection>
        <TestimonialSection testimonials={data?.testimonials}></TestimonialSection>
    </Box>

    )
}

export default Home;