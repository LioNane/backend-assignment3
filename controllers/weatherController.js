const {weatherData} = require('../data/weatherData');

function getWeather(req, res){
    const cityQuery = req.query.city.trim().toLowerCase();

    const latestObservation = weatherData.findLast(
        (item) => item.name.toLowerCase() === cityQuery
    );

    if (!latestObservation){
        return res.status(404).json({
            error: 'Not found'
        });
    }

    res.status(200).json({
        ...latestObservation,
        sampleData: true
    });
}

function getCityInfo(req, res){
    const cityParam = req.params.city.trim().toLowerCase();

    const city = weatherData.find(
        (item) => item.name.trim().toLowerCase() === cityParam
    );

    if (!city){
        return res.status(404).json({
            error: 'Not found'
        });
    }

    res.status(200).json({
        name: city.name,
        code: city.code,
        coordinates: city.coordinates
    });
}

function postWeatherObservation(req, res) {
  const { city, temperatureC, description, humidity, windSpeedMps } = req.body;
  const normalizedCity = city.trim().toLowerCase();

  const existingCity = weatherData.find(
    (item) => item.name.toLowerCase() === normalizedCity
  );

  if (!existingCity) {
    return res.status(404).json({
      error: `City "${city.trim()}" is not supported`
    });
  }

  const newObservation = {
    name: existingCity.name,
    countryCode: existingCity.countryCode,
    coordinates: existingCity.coordinates,
    temperatureC,
    description: description.trim(),
    humidity,
    windSpeedMps
  };

  weatherData.push(newObservation);

  res.status(201).json({
    ...newObservation,
    sampleData: true
  });
}

module.exports = {
  getWeather,
  getCityInfo,
  postWeatherObservation
};