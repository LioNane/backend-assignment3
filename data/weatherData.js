const weatherData = [
  {
    name: 'Astana',
    countryCode: 'KZ',
    coordinates: { lat: 51.1694, lon: 71.4491 },
    temperatureC: -12,
    description: 'Clear sky',
    humidity: 65,
    windSpeedMps: 3.2,
  },
  {
    name: 'Almaty',
    countryCode: 'KZ',
    coordinates: { lat: 43.2220, lon: 76.8512 },
    temperatureC: -2,
    description: 'Light snow',
    humidity: 78,
    windSpeedMps: 1.5,
    },
  {
    name: 'London',
    countryCode: 'GB',
    coordinates: { lat: 51.5072, lon: -0.1276 },
    temperatureC: 7,
    description: 'Rainy',
    humidity: 85,
    windSpeedMps: 5.1,
    }
];

module.exports = {weatherData};