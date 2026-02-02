const loginUser = require('../controllers/loginUser');
const { errorHandler } = require('../middleware/errorHandler');

const loginService = async (req, res) => {
   try {
      const loggedUser = await loginUser(req.body);
      res.json({ message: 'Użytkownik zalogowany', loggedUser });
   } catch (err) {
      errorHandler(err, res)
   }
};

module.exports = loginService;
