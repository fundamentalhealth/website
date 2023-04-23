import Box from '@mui/material/Box';
import {DividerStyles} from './Divider.styles';

interface props {
    position?: string
}

const LightDivider = ({position}:{position: props | undefined})=> {

    const setPosition = position?.position === undefined ? "" : "absolute";

    return (<DividerStyles dividerPosition={setPosition} sx={{'fill': 'white', 'stroke': 'white'}}>
    <Box>
        <svg width="100%" height="100" viewBox="0 0 100 102" preserveAspectRatio="none">
            <path d="M-10 0 L20 90 L110 0 V100 H0" />
        </svg>
    </Box>
    <Box sx={{marginTop: '-10px', height:'105px', backgroundColor: 'white', zIndex: 99999, width: '100%'}}>
    </Box>
    </DividerStyles>)
};

export default LightDivider;