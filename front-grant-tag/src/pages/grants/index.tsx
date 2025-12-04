import { GrantList } from '../../features/grants/components/GrantList';
import { Button, Box, Typography, Container } from '@mui/material';
import { Link } from 'react-router-dom';

const GrantsPage = () => {
  return (
    <Container sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4, gap: 2 }}>
        <Typography variant="h4" component="h1" align="center">
          Grants Directory
        </Typography>
        <Button component={Link} to="/grants/create" variant="contained" color="primary">
          Add New Grant
        </Button>
      </Box>
      <GrantList />
    </Container>

  );
};

export default GrantsPage;
