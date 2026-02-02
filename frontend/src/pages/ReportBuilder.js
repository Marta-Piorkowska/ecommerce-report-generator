import { useState } from 'react';
import {
   Card,
   CardContent,
   Typography,
   Button,
   Slider,
   TextField,
   Box,
   Autocomplete,
   FormControl,
   Select,
   MenuItem,
} from '@mui/material';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import dayjs from 'dayjs';

const ReportBuilder = ({ products, onGenerate, store_id }) => {
   const [timeRange, setTimeRange] = useState('30');
   const [dateRange, setDateRange] = useState([null, null]);
   const [amount, setAmount] = useState([0, 5000]);
   const [selectedProducts, setSelectedProducts] = useState([]);

   const handleGenerate = () => {
      const filters = {
         amountRange: { min: amount[0], max: amount[1] },
         products: selectedProducts.map(p => p.id),
         store_id
      };

      if (timeRange === 'custom' && dateRange[0] && dateRange[1]) {
         filters.startDate = dateRange[0].toISOString();
         filters.endDate = dateRange[1].toISOString();
      } else {
         const days = parseInt(timeRange);
         const start = dayjs().subtract(days, 'day');
         filters.startDate = start.toISOString();
         filters.endDate = dayjs().toISOString();
      }

      onGenerate(filters);
   };

   return (
      <Card sx={{ mb: 3, bgcolor: 'rgba(255,255,255,0.85)' }}>
         <CardContent>
            <Typography variant="h6" gutterBottom>
               Filtry raportu
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'flex-start', mb: 2 }}>
               <Box sx={{ minWidth: 200 }}>
                  <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                     Wybierz okres raportu
                  </Typography>
                  <FormControl fullWidth>
                     <Select
                        sx={{
                           bgcolor: 'rgba(255,255,255,0.9)',
                           '& .MuiOutlinedInput-notchedOutline': { borderColor: '#1976d2' },
                        }}
                        value={timeRange}
                        onChange={(e) => setTimeRange(e.target.value)}
                     >
                        <MenuItem value="30">Ostatnie 30 dni</MenuItem>
                        <MenuItem value="60">Ostatnie 60 dni</MenuItem>
                        <MenuItem value="90">Ostatnie 90 dni</MenuItem>
                        <MenuItem value="custom">Wybierz ręcznie</MenuItem>
                     </Select>
                  </FormControl>

                  {timeRange === 'custom' && (
                     <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                           <DatePicker
                              label="Od"
                              value={dateRange[0]}
                              onChange={(newValue) => setDateRange([newValue, dateRange[1]])}
                              slotProps={{ textField: { fullWidth: true, size: 'small' } }}
                           />
                           <DatePicker
                              label="Do"
                              value={dateRange[1]}
                              onChange={(newValue) => setDateRange([dateRange[0], newValue])}
                              slotProps={{ textField: { fullWidth: true, size: 'small' } }}
                           />
                        </Box>
                     </LocalizationProvider>
                  )}
               </Box>

               <Box sx={{ minWidth: 250, flex: 1 }}>
                  <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                     Zakres wartości zamówienia
                  </Typography>
                  <FormControl fullWidth>
                     <Box
                        sx={{
                           mt: 0,
                           p: 1.5,
                           border: '1px solid #1976d2',
                           borderRadius: 1,
                           bgcolor: 'rgba(255,255,255,0.9)',
                        }}
                     >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                           <Typography sx={{ minWidth: 50, color: '#1565c0', fontWeight: 'bold' }}>
                              {amount[0]} zł
                           </Typography>
                           <Slider
                              value={amount}
                              onChange={(_, v) => setAmount(v)}
                              min={0}
                              max={10000}
                              step={50}
                              valueLabelDisplay="auto"
                              sx={{ color: '#1976d2', flex: 1 }}
                           />
                           <Typography sx={{ minWidth: 50, textAlign: 'right', color: '#1565c0', fontWeight: 'bold' }}>
                              {amount[1]} zł
                           </Typography>
                        </Box>
                     </Box>
                  </FormControl>
               </Box>

               <Box sx={{ minWidth: 250, flex: 1 }}>
                  <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                     Produkty uwzględnione w raporcie
                  </Typography>
                  <Autocomplete
                     sx={{
                        bgcolor: 'rgba(255,255,255,0.9)',
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: '#1976d2' },
                     }}
                     multiple
                     options={products}
                     value={selectedProducts}
                     onChange={(_, value) => setSelectedProducts(value)}
                     getOptionLabel={(option) => option.product_name}
                     isOptionEqualToValue={(option, value) => option.id === value.id}
                     renderInput={(params) => <TextField {...params} placeholder="Wybierz produkty" />}
                  />
               </Box>
            </Box>

            <Box textAlign="right" sx={{ mt: 2 }}>
               <Button variant="contained" onClick={handleGenerate}>
                  Generuj raport
               </Button>
            </Box>
         </CardContent>
      </Card>
   );
};

export default ReportBuilder;
