
import CircularProgress from '@mui/material/CircularProgress';

import { StyledLoader } from './styles';

export const Loader = () => {
  return (
    <StyledLoader
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
      }}
    >
      <CircularProgress />
    </StyledLoader>
  )
};
