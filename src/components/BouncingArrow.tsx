import Box from '@mui/material/Box';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import './css/arrow.css';
import { Link } from '@mui/material';
import { css } from '@emotion/css';

import { BouncingObject } from './BouncingArrow.style';

const Arrow = ({click} : {click  : any}) => {

    const arrowStyles= css({
        color: '#D0D0D0',
        position: 'absolute'
    });

    return (                      
    <Box className="float-right">
        <Link onClick={click}>
            <BouncingObject partOnePosition='.7' partTwoPosition='.9' bounceRate='1.5'><KeyboardArrowDownIcon sx={{...styles, width: '100px', maxHeight: '100px', height: '10vh', minHeight: '50px'}}></KeyboardArrowDownIcon></BouncingObject>
        </Link>
    </Box>)

};

export default Arrow;