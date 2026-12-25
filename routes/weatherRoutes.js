const express = require('express');
const router = express.Router();

const {
  getWeather,
  getCityInfo,
  addWeatherObservation
} = require('../controllers/weatherController');

const {
  validateCityQuery,
  validateWeatherBody
} = require('../middleware/validateWeather');

router.get('/weather', validateCityQuery, getWeather);
router.get('/cities/:city', getCityInfo);
router.post('/weather', validateWeatherBody, addWeatherObservation);

module.exports = router;