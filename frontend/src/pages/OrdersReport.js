import { Card, CardContent, Typography, Box } from '@mui/material';
import { LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const OrdersReport = ({ orders }) => {
   const salesData = [];
   const revenueData = [];
   const productCounts = {};

   orders.forEach(order => {
      const date = new Date(order.order_date).toLocaleDateString();

      const existingSales = salesData.find(d => d.date === date);
      if (existingSales) existingSales.count += 1;
      else salesData.push({ date, count: 1 });

      const existingRevenue = revenueData.find(d => d.date === date);
      if (existingRevenue) existingRevenue.revenue += order.total_amount;
      else revenueData.push({ date, revenue: order.total_amount });

      order.OrderItems?.forEach(item => {
         productCounts[item.item_name] = (productCounts[item.item_name] || 0) + item.quantity;
      });
   });

   const topProducts = Object.entries(productCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, quantity]) => ({ name, value: quantity }));

   const COLORS = ['#1976d2', '#42a5f5', '#90caf9', '#1565c0', '#64b5f6'];

   return (
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 2, mb: 3 }}>
         <Card sx={{ bgcolor: 'rgba(255,255,255,0.85)' }}>
            <CardContent>
               <Typography variant="h6" gutterBottom>Ilość zamówień</Typography>
               <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={salesData}>
                     <XAxis dataKey="date" />
                     <YAxis />
                     <Tooltip />
                     <Line type="monotone" dataKey="count" stroke="#1976d2" strokeWidth={2} />
                  </LineChart>
               </ResponsiveContainer>
            </CardContent>
         </Card>

         <Card sx={{ bgcolor: 'rgba(255,255,255,0.85)' }}>
            <CardContent>
               <Typography variant="h6" gutterBottom>Przychód</Typography>
               <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={revenueData}>
                     <XAxis dataKey="date" />
                     <YAxis />
                     <Tooltip formatter={(value) => `${value} PLN`} />
                     <Line type="monotone" dataKey="revenue" stroke="#42a5f5" strokeWidth={2} />
                  </LineChart>
               </ResponsiveContainer>
            </CardContent>
         </Card>

         <Card sx={{ bgcolor: 'rgba(255,255,255,0.85)' }}>
            <CardContent>
               <Typography variant="h6" gutterBottom>Top 5 produktów</Typography>
               <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                     <Pie data={topProducts} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60} label>
                        {topProducts.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                     </Pie>
                     <Tooltip />
                  </PieChart>
               </ResponsiveContainer>
            </CardContent>
         </Card>
      </Box>
   );
};

export default OrdersReport;
