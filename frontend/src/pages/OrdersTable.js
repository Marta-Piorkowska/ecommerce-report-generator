import { useState } from 'react';
import {
   Table,
   TableHead,
   TableBody,
   TableRow,
   TableCell,
   Paper,
   TableContainer,
   Collapse,
   IconButton,
   Box,
} from '@mui/material';
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';

const OrdersTable = ({ orders }) => {
   const [openRows, setOpenRows] = useState({});

   const toggleRow = (orderId) => {
      setOpenRows(prev => ({ ...prev, [orderId]: !prev[orderId] }));
   };

   return (
      <TableContainer component={Paper} sx={{ mb: 3, bgcolor: 'rgba(255,255,255,0.85)' }}>
         <Table size="small">
            <TableHead>
               <TableRow>
                  <TableCell sx={{ color: '#1976d2', fontWeight: 'bold' }}>Zamówienie ID</TableCell>
                  <TableCell sx={{ color: '#1976d2', fontWeight: 'bold' }}>Data</TableCell>
                  <TableCell sx={{ color: '#1976d2', fontWeight: 'bold' }}>Produkty</TableCell>
                  <TableCell sx={{ color: '#1976d2', fontWeight: 'bold' }}>Łączna kwota</TableCell>
               </TableRow>
            </TableHead>
            <TableBody>
               {orders.map(order => (
                  <>
                     <TableRow key={order.id}>
                        <TableCell>{order.id}</TableCell>
                        <TableCell>{new Date(order.order_date).toLocaleDateString()}</TableCell>
                        <TableCell>
                           <IconButton
                              size="small"
                              onClick={() => toggleRow(order.id)}
                           >
                              {openRows[order.id] ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                           </IconButton>
                           {order.OrderItems.length} produktów
                        </TableCell>
                        <TableCell>{order.total_amount} PLN</TableCell>
                     </TableRow>

                     <TableRow>
                        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={4}>
                           <Collapse in={openRows[order.id]} timeout="auto" unmountOnExit>
                              <Box margin={1}>
                                 <Table size="small">
                                    <TableHead>
                                       <TableRow>
                                          <TableCell sx={{ color: '#1976d2', fontWeight: 'bold' }}>Nazwa produktu</TableCell>
                                          <TableCell sx={{ color: '#1976d2', fontWeight: 'bold' }}>Ilość</TableCell>
                                          <TableCell sx={{ color: '#1976d2', fontWeight: 'bold' }}>Cena</TableCell>
                                          <TableCell sx={{ color: '#1976d2', fontWeight: 'bold' }}>Łączna kwota</TableCell>
                                       </TableRow>
                                    </TableHead>
                                    <TableBody>
                                       {order.OrderItems.map(item => (
                                          <TableRow key={item.id}>
                                             <TableCell>{item.item_name}</TableCell>
                                             <TableCell>{item.quantity}</TableCell>
                                             <TableCell>{item.price_at_purchase} PLN</TableCell>
                                             <TableCell>{item.quantity * item.price_at_purchase} PLN</TableCell>
                                          </TableRow>
                                       ))}
                                    </TableBody>
                                 </Table>
                              </Box>
                           </Collapse>
                        </TableCell>
                     </TableRow>
                  </>
               ))}
            </TableBody>
         </Table>
      </TableContainer>
   );
};

export default OrdersTable;
