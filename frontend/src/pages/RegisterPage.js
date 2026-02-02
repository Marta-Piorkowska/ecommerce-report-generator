import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import client from '../api/client';
import {
   Box,
   Card,
   CardContent,
   Typography,
   TextField,
   Button,
   CircularProgress,
   IconButton,
   InputAdornment,
   Autocomplete,
} from '@mui/material';
import { Visibility, VisibilityOff, CheckCircleOutline } from '@mui/icons-material';

const RegisterPage = () => {
   const navigate = useNavigate();

   const [userName, setUserName] = useState('');
   const [password, setPassword] = useState('');
   const [repeatPassword, setRepeatPassword] = useState('');
   const [store, setStore] = useState('');
   const [storeOptions, setStoreOptions] = useState([]);

   const [submitted, setSubmitted] = useState(false);
   const [loading, setLoading] = useState(false);
   const [showPassword, setShowPassword] = useState(false);
   const [showRepeat, setShowRepeat] = useState(false);
   const [error, setError] = useState('');
   const [success, setSuccess] = useState(false);


   const isUserNameError = submitted && !userName;
   const isPasswordError = submitted && !password;
   const isRepeatError = submitted && !repeatPassword;
   const isPasswordMatchError = submitted && password !== repeatPassword;
   const isStoreError = submitted && !store;

   const handleTogglePassword = () => setShowPassword(prev => !prev);
   const handleToggleRepeat = () => setShowRepeat(prev => !prev);

   useEffect(() => {
      const fetchStores = async () => {
         try {
            const res = await client.get('/stores');
            setStoreOptions(res.data.stores);
         } catch (err) {
            console.error('Błąd pobierania sklepów', err);
         }
      };
      fetchStores();
   }, []);

   const handleSubmit = async (e) => {
      e.preventDefault();
      setSubmitted(true);
      setError('');

      if (!userName || !password || !repeatPassword || password !== repeatPassword || !store) return;

      const matchedStore = storeOptions.find(s => s.name.toLowerCase() === store.toLowerCase());
      const isStoreNew = !matchedStore;
      const store_id = matchedStore ? matchedStore.id : null;

      const payload = {
         userName,
         password,
         repeat_password: repeatPassword,
         isStoreNew,
         storeName: store,
         store_id
      };

      setLoading(true);
      try {
         await client.post('/register', payload);
         setSuccess(true);

         setTimeout(() => {
            navigate('/login');
         }, 1500);
      } catch (err) {
         setError(err.response?.data?.error || 'Błąd rejestracji');
      } finally {
         setLoading(false);
      }
   };

   return (
      <Box
         sx={{
            minHeight: '100vh',
            backgroundImage: 'url(/background.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            p: 2,
         }}
      >
         <Card sx={{ minWidth: 300, maxWidth: 400, bgcolor: 'rgba(255,255,255,0.85)', p: 3 }} elevation={10}>
            <CardContent>
               <Typography variant="h4" align="center" gutterBottom>
                  Rejestracja
               </Typography>

               {error && (
                  <Typography color="error" align="center" gutterBottom>
                     {error}
                  </Typography>
               )}

               <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <TextField
                     label="Login"
                     value={userName}
                     onChange={(e) => setUserName(e.target.value)}
                     error={isUserNameError}
                     helperText={isUserNameError ? 'Pole wymagane' : ''}
                     fullWidth
                  />

                  <TextField
                     label="Hasło"
                     type={showPassword ? 'text' : 'password'}
                     value={password}
                     onChange={(e) => setPassword(e.target.value)}
                     error={isPasswordError || isPasswordMatchError}
                     helperText={isPasswordError ? 'Pole wymagane' : isPasswordMatchError ? 'Hasła nie zgadzają się' : ''}
                     fullWidth
                     InputProps={{
                        endAdornment: (
                           <InputAdornment position="end">
                              <IconButton onClick={handleTogglePassword} edge="end" aria-label="toggle password visibility">
                                 {showPassword ? <VisibilityOff /> : <Visibility />}
                              </IconButton>
                           </InputAdornment>
                        ),
                     }}
                  />

                  <TextField
                     label="Powtórz hasło"
                     type={showRepeat ? 'text' : 'password'}
                     value={repeatPassword}
                     onChange={(e) => setRepeatPassword(e.target.value)}
                     error={isRepeatError || isPasswordMatchError}
                     helperText={isRepeatError ? 'Pole wymagane' : isPasswordMatchError ? 'Hasła nie zgadzają się' : ''}
                     fullWidth
                     InputProps={{
                        endAdornment: (
                           <InputAdornment position="end">
                              <IconButton onClick={handleToggleRepeat} edge="end" aria-label="toggle repeat password visibility">
                                 {showRepeat ? <VisibilityOff /> : <Visibility />}
                              </IconButton>
                           </InputAdornment>
                        ),
                     }}
                  />

                  <Autocomplete
                     freeSolo
                     options={storeOptions.map(s => s.name)}
                     value={store}
                     onChange={(e, newValue) => setStore(newValue || '')}
                     onInputChange={(e, newInputValue) => setStore(newInputValue)}
                     renderInput={(params) => (
                        <TextField
                           {...params}
                           label="Nazwa sklepu"
                           error={isStoreError}
                           helperText={isStoreError ? 'Pole wymagane' : ''}
                           fullWidth
                        />
                     )}
                  />

                  <Button type="submit" variant="contained" fullWidth disabled={loading} sx={{ height: 44 }}>
                     {loading ? <CircularProgress size={24} color="inherit" /> : 'Zarejestruj się'}
                  </Button>
               </Box>

               {success && (
                  <Box
                     sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        bgcolor: 'rgba(255, 255, 255, 0.85)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 10,
                        animation: 'fadeIn 0.5s ease-out',
                     }}
                  >
                     <CheckCircleOutline sx={{ fontSize: 64, color: 'green', mb: 2, animation: 'scaleIn 0.5s ease-out' }} />
                     <Typography variant="h5" color="green">
                        Rejestracja udana!
                     </Typography>
                  </Box>
               )}

               <Typography variant="body2" align="center" sx={{ mt: 2 }}>
                  Masz już konto?{' '}
                  <Link to="/login" style={{ color: '#1976d2', textDecoration: 'none' }}>
                     Zaloguj się
                  </Link>
               </Typography>
            </CardContent>
         </Card>
      </Box>
   );
};

export default RegisterPage;
