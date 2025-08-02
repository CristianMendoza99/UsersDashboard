import { SxProps, Theme } from '@mui/material';

export const modalStyle: SxProps<Theme> = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: {
    xs: '90%',
    sm: '80%',
    md: '600px',
    lg: '800px',
  },
  height: {
    xs: '100%',
    sm: '80%',
    md: '550px',
    lg: '600px',
  },
  bgcolor: 'background.paper',
  borderRadius: 2,
  boxShadow: 24,
  p: 4,
};

export const mapBoxStyle: SxProps<Theme> = {
  height: '300px',
  width: '100%',
  borderRadius: 1,
  overflow: 'hidden',
};

export const leftPanelStyle: SxProps<Theme> = {
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 1,
  borderRight: { sm: '1px solid #e0e0e0' },
  pr: { sm: 2 },
  pb: { xs: 2, sm: 0 },
};
