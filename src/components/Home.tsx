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
import TestimonialSection from './TestimonialSection';

import { useRef, useEffect, useReducer, Reducer } from "react";
import ContactSection from './ContactSection';
import DarkDivider from './Divider/DarkDivider';
import Footer from './Footer';

interface State {
  ref: React.RefObject<HTMLDivElement>
}

interface Action {
  type: string,
  value: React.RefObject<HTMLDivElement> | undefined
}

const Home = () => {
  const scrollOffset = 70;

  const mainRef = useRef<HTMLDivElement>(null);
  const welcomeRef = useRef<HTMLDivElement>(null); 
  const providerRef = useRef<HTMLDivElement>(null);
  const serviceRef = useRef<HTMLDivElement>(null);
  const testimonailRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const initialState : State = {
    ref: mainRef
  }

  const ReducerFunction = (state: State, action: Action) => {
    if(action.type === "reset" || action.value === undefined)
      return initialState;
    
    const result: State = {...state}
    result.ref = action.value;
    return result;
  }
  
  const [state, dispatch] = useReducer<Reducer<State, Action>, State>(ReducerFunction, initialState, ()=> initialState);
  const headersData = [
    {
      label: 'About',
      divRef: welcomeRef,
    },
    {
      label: 'Provider Info',
      divRef: providerRef,
    },
    {
      label: 'Services',
      divRef: serviceRef,
    },
    {
      label: 'Testimonials',
      divRef: testimonailRef,
    },
    {
      label: 'Contact',
      divRef: contactRef
    }

  ];
  useEffect(()=>{
    if(state.ref.current !==null)
    {
      const yPosition = state.ref.current.getBoundingClientRect().top + window.scrollY - scrollOffset;
      window.scrollTo({top: yPosition, behavior: 'smooth'});
    }
  }, [state]);

  const handleClickEvent = (divRef: React.RefObject<HTMLDivElement>) => {
      dispatch({
        type: "scollEvent",
        value: divRef
      })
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
        
    <Box ref={mainRef}>
        <GlobalStyles styles={{ ul: { margin: 0, padding: 0, listStyle: 'none' } }} />
        <CssBaseline />
        <AppNavigation appProps={{headerData: headersData, title: data?.contactInfo.companyShortName, click: (href: any)=>{handleClickEvent(href)}}}></AppNavigation>
        <Box sx={{
                height: '100vh',
                position: 'relative',
                minHeight: '450px'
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
                                
                                <Box component='img' sx={{width:'350px', paddingRight: '0', maxHeight: '250px', height:'25vh', minHeight: '100px'}} src={logo} />
                                <Arrow click={scrollToAbout}></Arrow>
                            </Box>
            <LightDivider position={{position: "absoute"}}></LightDivider>
        </Box>
        

        <WelcomeSection ref={welcomeRef} data={data?.intro}></WelcomeSection>
        <ProviderInfoSection ref ={providerRef} data={data?.provider}></ProviderInfoSection>
        <ServicesOfferedSection ref={serviceRef} data={data?.services}></ServicesOfferedSection>
        <TestimonialSection ref={testimonailRef} data={data?.testimonials}></TestimonialSection>
        <ContactSection ref={contactRef} data={data?.contactInfo}></ContactSection>
        <Footer></Footer>                
    </Box>

  )
}

export default Home;