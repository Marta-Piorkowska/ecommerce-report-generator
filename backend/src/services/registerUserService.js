const registerUser = require('../controllers/registerUser');
const { errorHandler } = require('../middleware/errorHandler');

const registerUserService = async (req, res) => {
   try {
      const user = await registerUser(req.body);
      res.json({ message: 'Użytkownik utworzony', user });
   } catch (err) {
      errorHandler(err, res)
   }
};

module.exports = registerUserService;
