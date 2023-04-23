import Box from '@mui/material/Box';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import './css/arrow.css';

const Arrow = ({ } : { }) => {

    let styles = {
        'color': '#D0D0D0',
        'position': 'absolute'
    }

    return (                      
    <Box className="float-right">
        <a data-scroll href="#about">
            <div className='fa-bounce'><KeyboardArrowDownIcon sx={{...styles, width: '100px', height: '100px'}}></KeyboardArrowDownIcon></div>
        </a>
    </Box>)

};

export default Arrow;