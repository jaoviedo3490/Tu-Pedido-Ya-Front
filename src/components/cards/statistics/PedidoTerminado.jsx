import PropTypes from 'prop-types';
// material-ui
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';

// project imports
import MainCard from 'components/MainCard';

// assets
//import RiseOutlined from '@ant-design/icons/RiseOutlined';
import CheckCircleFilled from '@ant-design/icons/CheckCircleFilled';
import ExclamationCircleFilled from '@ant-design/icons/ExclamationCircleFilled';

const iconSX = { fontSize: '1 rem', color: 'inherit', marginLeft: 0, marginRight: 0 };

export default function PedidoTerminado({ color ='success', title, count, transaction_status }) {
  return (
    <MainCard contentSX={{ p: 2.25 }}>
      <Stack sx={{ gap: 0.5 }}>
        <Typography variant="h6" color="text.secondary">
          {title}
        </Typography>
        <Grid container sx={{ alignItems: 'center' }}>
          <Grid>
            <Typography variant="h4" color="inherit">
              {count}
            </Typography>
          </Grid>
          
            <Grid>
              <Chip
                variant="combined"
                color={transaction_status !== 'Approved' ? 'error' : color}
                icon={ transaction_status !== 'Approved' ? (<ExclamationCircleFilled/>) : <CheckCircleFilled style={iconSX} />}
                label={'Terminado'}
                sx={{ ml: 1.25, pl: 1 }}
                size="small"
              />
            </Grid>
          
        </Grid>
      </Stack>
      <Box sx={{ pt: 2.25 }}>
        <Typography variant="caption" color="text.secondary">
          Estado Pago: {transaction_status}
        </Typography>
      </Box>
      <ButtonGroup variant="outlined" aria-label="Basic button group">
            <Button href="#text-buttons">Ver detalles</Button>
          </ButtonGroup>
    </MainCard>
  );
}

PedidoTerminado.propTypes = {
  color: PropTypes.string,
  title: PropTypes.string,
  count: PropTypes.string,
  transaction_status: PropTypes.string,

};
