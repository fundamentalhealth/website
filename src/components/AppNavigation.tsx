import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    IconButton,
    SwipeableDrawer,
    Link,
    MenuItem,
    Box,
    List,
    ListItem,
  } from '@mui/material'
  import MenuIcon from '@mui/icons-material/Menu'
  import React, { useState, useEffect } from 'react';

  interface AppNavigationProps {
    headerData: HeaderData[],
    title: string | undefined,
    click: Function,
    welcomeRef: React.RefObject<HTMLDivElement>
  }
  interface HeaderData {
    label: string,
    href: any
  }

 const AppNavigation = ({appProps} : {appProps: AppNavigationProps})=> {
  
    const [state, setState] = useState({
      mobileView: false,
      drawerOpen: false,
    });
  
    const { mobileView, drawerOpen } = state;
  
    useEffect(() => {
      const setResponsiveness = () => {
        return window.innerWidth < 900
          ? setState((prevState) => ({ ...prevState, mobileView: true }))
          : setState((prevState) => ({ ...prevState, mobileView: false }));
      };
  
      setResponsiveness();
  
      window.addEventListener('resize', () => setResponsiveness());
  
      return () => {
        window.removeEventListener('resize', () => setResponsiveness());
      };
    }, []);
  


    const displayDesktop = () => {
      return (
        <Toolbar sx={{  color: 'black',    display: 'flex',
        justifyContent: 'space-between'}}>
          {appProps.title}
          <div>{getMenuButtons()}</div>
        </Toolbar>
      );
    };
  
    const displayMobile = () => {
      const handleDrawerOpen = () =>
        setState((prevState) => ({ ...prevState, drawerOpen: true }));
      const handleDrawerClose = () =>
        setState((prevState) => ({ ...prevState, drawerOpen: false }));
    
    
  
      return (
        <Toolbar>
          <IconButton
            {...{
              edge: 'start',
              color: 'inherit',
              'aria-label': 'menu',
              'aria-haspopup': 'true',
              onClick: handleDrawerOpen,
            }}
          >
            <MenuIcon />
          </IconButton>
  
          <SwipeableDrawer
            {...{
              anchor: 'left',
              open: drawerOpen,
              onClose: handleDrawerClose,
              onOpen: handleDrawerOpen
            }}
          >
            <Box sx={{      padding: '20px 30px'}}>{getDrawerChoices()}</Box>
          </SwipeableDrawer>
  
          <Box sx={{color: 'black'}}>{appProps.title}</Box>
        </Toolbar>
      );
    };
  
    const getDrawerChoices = () => {
      return appProps.headerData.map(({ label, href }) => {
        return (
          <List>
            <ListItem>
            <Link
            {...{
              to: "",
              color: 'inherit',
              style: { textDecoration: 'none' },
              key: label
            }}
          >
            <MenuItem onClick={()=>{debugger; appProps.click()}} sx={{color:'black'}}>{label}</MenuItem>
            </Link>
            </ListItem>
          </List>
        );
      });
    };
  

  
    const getMenuButtons = () => {
      return appProps.headerData.map(({ label, href }) => {
        return (
          <Button
            {...{
              key: label,
              color: 'inherit',
              to: href

            }}
            sx={{      fontFamily: 'Open Sans, sans-serif',
            fontWeight: 700,
            size: '18px',
            marginLeft: '38px',
            color:'black'}}
            onClick={()=>{debugger; appProps.click();}}
          >
            {label}
          </Button>
        );
      });
    };
  
    return (
      <header>
        <AppBar sx={{      backgroundColor: '#f5f5f5',
      paddingRight: '79px',
      paddingLeft: '118px',
      '@media (max-width: 900px)': {
        paddingLeft: 0,
      }}}>
          {mobileView ? displayMobile() : displayDesktop()}
        </AppBar>
      </header>
    );
  };
  export default AppNavigation;