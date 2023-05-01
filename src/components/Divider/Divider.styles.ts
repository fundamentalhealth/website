import { styled } from '@mui/material/styles';

import Box from '@mui/material/Box';

export const DividerStyles = styled(Box, {
    shouldForwardProp: (propName) => propName !== 'dark'
})

(({dividerPosition}: {dividerPosition : string})=>({
    height: '200px',
    bottom: '0',
    left: '0',
    width: '100%',
    background: 'none',
    zIndex: '99',
    strokeWidth: '4',
    position: dividerPosition == 'absolute' ? 'absolute' : 'relative'
}));
