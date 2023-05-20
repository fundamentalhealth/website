import Box from '@mui/material/Box';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import './css/arrow.css';
import { Link } from '@mui/material';

const Arrow = ({click} : {click  : any}) => {

    let styles = {
        'color': '#D0D0D0',
        'position': 'absolute'
    }

    return (                      
    <Box className="float-right">
        <Link onClick={click}>
            <div className='fa-bounce'><KeyboardArrowDownIcon sx={{...styles, width: '100px', maxHeight: '100px', height: '10vh', minHeight: '50px'}}></KeyboardArrowDownIcon></div>
        </Link>
    </Box>)

};

export default Arrow;