import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  const location = useLocation();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid #333' }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters>
            <LocalOfferIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1, color: 'primary.main' }} />
            <Typography
              variant="h6"
              noWrap
              component={Link}
              to="/"
              sx={{
                mr: 2,
                display: { xs: 'none', md: 'flex' },
                fontFamily: 'monospace',
                fontWeight: 700,
                letterSpacing: '.1rem',
                color: 'inherit',
                textDecoration: 'none',
                flexGrow: 1,
              }}
            >
              GRANT TAGGER
            </Typography>

            <Box sx={{ display: 'flex', gap: 2 }}>
               <Button 
                component={Link} 
                to="/grants" 
                color={location.pathname === '/grants' ? 'primary' : 'inherit'}
               >
                Grants
              </Button>
               <Button 
                component={Link} 
                to="/grants/create" 
                color={location.pathname === '/grants/create' ? 'primary' : 'inherit'}
               >
                New Grant
              </Button>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Container component="main" maxWidth="lg" sx={{ flexGrow: 1, py: 4 }}>
        {children}
      </Container>
    </Box>
  );
};
