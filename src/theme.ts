import { createTheme } from '@mui/material/styles';
import { red } from '@mui/material/colors';

import { PrimaryGrey, PrimaryWhite } from './components/Colors';

const theme = createTheme({
  palette: {
    primary: {
      main: '#556cd6',
    },
    secondary: {
      main: '#19857b',
    },
    error: {
      main: red.A400,
    }
  },
  typography:{
    fontFamily: 'Roboto'
  },
  components:{
    MuiLink: {
        defaultProps: {
          underline: 'none',
        },
        styleOverrides: {
          root: {
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            '&.MuiTypography-body1 > svg': {
              marginTop: 2,
            },
            '& svg:last-child': {
              marginLeft: 2,
            },
          },
        },
      },
      MuiTypography: {
        styleOverrides:{
          subtitle1: {
            fontSize: '.9rem',
            color: '#787878',
            fontStyle: 'italic',
            paddingTop: '10px',
            paddingLeft: '10px'
          }
        }
      },
      MuiAppBar: {
        styleOverrides: {
          colorPrimary: {
            backgroundColor: PrimaryGrey,
          },
          root:{
            color: 'black'
          }
        }
      }
    }
  }
);

export default theme;