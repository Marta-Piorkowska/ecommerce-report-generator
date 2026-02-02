import { useState, useEffect } from 'react';
import { Box, Typography, CircularProgress, Button } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import client from '../api/client';
import { useNavigate } from 'react-router-dom';
import OrdersReport from './OrdersReport';
import ReportBuilder from './ReportBuilder';
import OrdersTable from './OrdersTable';

const Dashboard = () => {
   const { user, loadingAuth, logout } = useAuth();
   const navigate = useNavigate();
   const [loading, setLoading] = useState(true);
   const [orders, setOrders] = useState([]);
   const [products, setProducts] = useState([]);
   const [error, setError] = useState('');
   const [loadingReport, setLoadingReport] = useState(false);


   useEffect(() => {
      if (!loadingAuth && !user) {
         navigate('/login');
      }
   }, [user, loadingAuth, navigate]);

   useEffect(() => {
      const fetchProducts = async () => {
         if (!user) return;

         try {
            setLoading(true);
            const res = await client.get('/products');
            setProducts(res.data.products || []);
         } catch (err) {
            setError('Błąd ładowania produktów');
         } finally {
            setLoading(false);
         }
      };

      fetchProducts();
   }, [user]);

   useEffect(() => {
      if (!user || products.length === 0) return;

      const defaultFilters = {
         store_id: user.storeId,
         amountRange: { min: 0, max: 10000 },
         products: [],
         startDate: new Date(new Date().setDate(new Date().getDate() - 30)).toISOString(),
         endDate: new Date().toISOString(),
      };

      const fetchInitialOrders = async () => {
         try {
            setLoading(true);
            const res = await client.post('/orders', defaultFilters);
            setOrders(res.data.orders);
         } catch (err) {
            setError(err.response?.data?.error || 'Błąd ładowania danych');
         } finally {
            setLoading(false);
         }
      };

      fetchInitialOrders();
   }, [user, products]);

   if (loadingAuth || loading) {
      return (
         <Box
            sx={{
               minHeight: '100vh',
               display: 'flex',
               justifyContent: 'center',
               alignItems: 'center',
               backgroundImage: 'url(/background2.png)',
               backgroundSize: 'cover',
               backgroundPosition: 'center',
            }}
         >
            <CircularProgress size={64} color="primary" />
         </Box>
      );
   }

   return (
      <Box
         sx={{
            minHeight: '100vh',
            backgroundImage: 'url(/background2.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            p: 3,
         }}
      >
         <Box
            sx={{
               display: 'flex',
               flexWrap: 'wrap',
               justifyContent: 'space-between',
               alignItems: 'center',
               mb: 3,
               p: 1.5,
               bgcolor: 'rgba(255,255,255,0.2)',
               borderRadius: 2,
               backdropFilter: 'blur(8px)',
               gap: 1,
            }}
         >
            <Typography
               variant="h4"
               sx={{
                  color: '#e8f0faff',
                  fontWeight: 'bold',
                  textShadow: '1.2px 1.2px 3px #0757b3ff',
                  flexGrow: 1,
                  minWidth: 0,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
               }}
            >
               Dashboard {user?.storeName ? `– ${user.storeName}` : ''}
            </Typography>

            <Box
               sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: 1,
                  flexShrink: 0,
               }}
            >
               <Typography
                  variant="body1"
                  sx={{ color: '#1565c0', fontWeight: 'bold', whiteSpace: 'nowrap' }}
               >
                  {user?.userName}
               </Typography>
               <Typography
                  variant="body2"
                  sx={{ color: '#1565c0', fontWeight: 'bold', whiteSpace: 'nowrap' }}
               >
                  {user?.role || 'Użytkownik'}
               </Typography>
               <Button
                  variant="contained"
                  size="small"
                  sx={{
                     bgcolor: '#42a5f5',
                     color: 'white',
                     fontWeight: 'bold',
                     '&:hover': { bgcolor: '#1e88e5' },
                     whiteSpace: 'nowrap',
                  }}
                  onClick={() => {
                     logout();
                     navigate('/login');
                  }}
               >
                  Wyloguj
               </Button>
            </Box>
         </Box>


         <ReportBuilder
            products={products}
            store_id={user.storeId}
            onGenerate={async (filters) => {
               setLoadingReport(true);
               try {
                  const res = await client.post('/orders', filters);
                  setOrders(res.data.orders);
               } catch (err) {
                  setError(err.response?.data?.error || 'Błąd ładowania raportu');
               } finally {
                  setLoadingReport(false);
               }
            }}
         />

         {loadingReport ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
               <CircularProgress size={48} />
            </Box>
         ) : error ? (
            <Typography color="error">{error}</Typography>
         ) : orders.length === 0 ? (
            <Typography>Brak danych do wyświetlenia</Typography>
         ) : (
            <>
               <OrdersReport orders={orders} />
               <OrdersTable orders={orders} />
            </>
         )}
      </Box>
   );
};

export default Dashboard;
