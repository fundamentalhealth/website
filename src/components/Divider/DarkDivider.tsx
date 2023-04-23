import Box from '@mui/material/Box';
import { DividerStyles } from './Divider.styles';

interface props {
    position?: string
}

const DarkDivider = ({position}:{position: props})=> {

    const setPosition = position?.position === undefined ? "" : "absolute";

    return (<DividerStyles dividerPosition={setPosition} sx={{'fill': '#f5f5f5', 'stroke': '#f5f5f5'}}>
    <Box>
        <svg width="100%" height="100" viewBox="0 0 100 102" preserveAspectRatio="none">
                <path d="M-10 0 L80 90 L110 0 V100 H0" /> 
        </svg>
    </Box>
    <Box sx={{marginTop: '-10px', height:'105px', backgroundColor: '#f5f5f5', zIndex: 99999, width: '100%'}}>
    </Box>
    </DividerStyles>)
};

export default DarkDivider;