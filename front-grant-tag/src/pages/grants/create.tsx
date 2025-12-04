import { GrantForm } from '../../features/grants/components/GrantForm';
import { Button, Box, Container } from '@mui/material';
import { Link } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const CreateGrantPage = () => {
  return (
    <Container sx={{ py: 4 }}>
       <Box sx={{ mb: 2 }}>
        <Button component={Link} to="/grants" startIcon={<ArrowBackIcon />}>
          Back to List
        </Button>
      </Box>
      <GrantForm />
    </Container>
  );
};

export default CreateGrantPage;
