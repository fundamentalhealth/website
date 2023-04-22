import Box from '@mui/material/Box';

const Divider = ({color, direction, absolute} : {color: String, direction: String, absolute: Boolean}) => {

    let styles = {
        'height': '200px',
        'bottom': '0', 
        'left': '0',
        'width': '100%', 
        'background': 'none',
        'z-index': '99',
        'stroke-width': '4',
        'position': absolute ? 'absolute': 'relative'
    }

    if(direction == "left" && color == "white")
    {


        return (<Box sx={{...styles, 'fill': 'white', 'stroke': 'white'}}>
        <Box>
            <svg width="100%" height="100" viewBox="0 0 100 102" preserveAspectRatio="none">
                <path d="M-10 0 L20 90 L110 0 V100 H0" />
            </svg>
        </Box>
        <Box sx={{marginTop: '-10px', height:'105px', backgroundColor: 'white', zIndex: 99999, width: '100%'}}>
        </Box>
        </Box>)
    }
    else
    {
        return (<Box sx={{...styles, 'fill': '#f5f5f5', 'stroke': '#f5f5f5'}}>
        <Box>
            <svg width="100%" height="100" viewBox="0 0 100 102" preserveAspectRatio="none">
                <path d="M-10 0 L80 90 L110 0 V100 H0" />       
            </svg>
        </Box>
        <Box sx={{marginTop: '-10px', height:'105px', backgroundColor: '#f5f5f5', zIndex: 99999, width: '100%'}}>
        </Box>
        </Box>)
    }

};

export default Divider;