import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchGrants } from '../state/grantsSlice';
import type { RootState, AppDispatch } from '../../../state/store';
import { 
  Grid, Card, CardContent, Typography, Chip, Box, TextField, 
  CircularProgress, Alert 
} from '@mui/material';

export const GrantList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items: grants, status, error } = useSelector((state: RootState) => state.grants);
  const [filterTag, setFilterTag] = useState('');

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchGrants());
    }
  }, [status, dispatch]);

  const filteredGrants = grants.filter(grant => {
    if (!filterTag) return true;
    return grant.tags.some(tag => 
      tag.tag_name.toLowerCase().includes(filterTag.toLowerCase())
    );
  });

  if (status === 'loading') return <CircularProgress sx={{ display: 'block', mx: 'auto', mt: 4 }} />;
  if (status === 'failed') return <Alert severity="error" sx={{ mt: 4 }}>{error}</Alert>;

  return (
    <Box sx={{ mt: 4 }}>
      <TextField 
        label="Filter by Tag" 
        variant="outlined" 
        fullWidth 
        sx={{ mb: 3 }}
        value={filterTag}
        onChange={(e) => setFilterTag(e.target.value)}
      />
      <Grid container spacing={3}>
        {filteredGrants.map((grant) => (
          <Grid size={{ xs: 12, md: 6 }} key={grant.id}>
            <Card elevation={2}>
              <CardContent>
                <Typography variant="h6" component="div">
                  {grant.grant_name}
                </Typography>
                <Typography sx={{ mb: 1.5 }} color="text.secondary">
                  {grant.grant_description}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {grant.tags.map((tag) => (
                    <Chip key={tag.id} label={tag.tag_name} color="primary" variant="outlined" size="small" />
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
        {filteredGrants.length === 0 && status === 'succeeded' && (
             <Typography variant="body1" sx={{ mt: 2, ml: 3, color: 'text.secondary' }}>
                No grants found.
             </Typography>
        )}
      </Grid>
    </Box>
  );
};
