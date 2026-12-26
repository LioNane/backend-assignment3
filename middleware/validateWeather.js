function validateCityQuery(req, res, next) {
    const {city} = req.query;

    if (typeof city !== "string" || city.trim() === ""){
        return res.status(400).json({
            error: 'Query parameter "city" is required and must a non-empty string'
        })
    }

    next()
}

function validateWeatherBody(req, res, next) {
  const { city, temperatureC, description, humidity, windSpeedMps } = req.body || {};

  if (typeof city !== 'string' || city.trim() === '') {
    return res.status(400).json({
      error: 'Field "city" must be a non-empty string'
    });
  }

  if (typeof description !== 'string' || description.trim() === '') {
    return res.status(400).json({
      error: 'Field "description" must be a non-empty string'
    });
  }

  if (typeof temperatureC !== 'number' || !Number.isFinite(temperatureC)) {
    return res.status(400).json({
      error: 'Field "temperatureC" must be a finite number'
    });
  }

  if (typeof humidity !== 'number' || !Number.isFinite(humidity) || humidity < 0 || humidity > 100) {
    return res.status(400).json({
      error: 'Field "humidity" must be a number between 0 and 100'
    });
  }

  if (typeof windSpeedMps !== 'number' || !Number.isFinite(windSpeedMps) || windSpeedMps < 0) {
    return res.status(400).json({
      error: 'Field "windSpeedMps" must be a non-negative number'
    });
  }

  next();
}

module.exports = {
  validateCityQuery,
  validateWeatherBody
};