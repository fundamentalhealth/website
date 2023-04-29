import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import GlobalStyles from '@mui/material/GlobalStyles';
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

import { useRef, useState, useEffect } from "react";



const Home = () => {
    
    const [actualRef, setActualRef] = useState(useRef<HTMLDivElement>(null));

    const welcomeRef = useRef<HTMLDivElement>(null); 
    const providerRef = useRef<HTMLDivElement>(null);
    const serviceRef = useRef<HTMLDivElement>(null);
    const testimonailRef = useRef<HTMLDivElement>(null);
    
    const headersData = [
      {
        label: 'About',
        href: welcomeRef,
      },
      {
        label: 'Provider Info',
        href: providerRef,
      },
      {
        label: 'Services',
        href: serviceRef,
      },
      {
        label: 'Testimonials',
        href: testimonailRef,
      }
    ];
    useEffect(()=>{
      if(actualRef.current !==null)
        actualRef.current.scrollIntoView({ behavior: "smooth" })
    }, [actualRef]);

    const handleClickEvent = (divRef: any) => {
        setActualRef(divRef);
    }
    const scrollToAbout = () => {
      handleClickEvent(welcomeRef);
    }
    
    const {data, loading} = useFetch("../../data/homepage.json");
    if(loading)
    return(
      <div>loading</div>
    )
    return (
        
    <Box>
        <GlobalStyles styles={{ ul: { margin: 0, padding: 0, listStyle: 'none' } }} />
        <CssBaseline />
        <AppNavigation appProps={{headerData: headersData, title: data?.contactInfo.companyShortName, click: (href: any)=>{handleClickEvent(href)}}}></AppNavigation>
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
                                <Arrow click={scrollToAbout}></Arrow>
                            </Box>
            <LightDivider position={{position: "absoute"}}></LightDivider>
        </Box>
        

        <WelcomeSection ref={welcomeRef} data={data?.intro}></WelcomeSection>
        <ProviderInfoSection ref ={providerRef} data={data?.provider}></ProviderInfoSection>
        <ServicesOfferedSection ref={serviceRef} data={data?.services}></ServicesOfferedSection>
        <TestimonialSection ref={testimonailRef} data={data?.testimonials}></TestimonialSection>
    </Box>

    )
}

export default Home;