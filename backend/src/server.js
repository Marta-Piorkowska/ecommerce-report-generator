require('dotenv').config();
const app = require('./app');
const sequelize = require('./config/database');

const PORT = process.env.PORT || 3001;

async function startServer() {
   try {
      await sequelize.authenticate();
      console.log('✅ Database connected');

      app.listen(PORT, () => {
         console.log(`🚀 Server running on http://localhost:${PORT}`);
      });
   } catch (error) {
      console.error('❌ Unable to connect to database:', error);
      process.exit(1);
   }
}

startServer();
