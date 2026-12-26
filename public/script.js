function renderError(message) {
  const $node = $($('#error-template')[0].content.cloneNode(true));
  $node.find('.error-box').text(message);
  $('#output').empty().append($node);
}

function renderWeather(data) {
  const $node = $($('#weather-template')[0].content.cloneNode(true));
  $node.find('.city-title').text(`${data.name}, ${data.countryCode}`);
  $node.find('.temperature').text(`${data.temperatureC}°C`);
  $node.find('.description').text(data.description);
  $node.find('.humidity').text(data.humidity);
  $node.find('.wind').text(data.windSpeedMps);
  $node.find('.coords').text(`${data.coordinates.lat}, ${data.coordinates.lon}`);
  $('#output').empty().append($node);
}

$('#weather-form').on('submit', async function (event) {
  event.preventDefault();
  const city = $('#city-input').val().trim();

  try {
    const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
    const data = await response.json();

    if (!response.ok) {
      renderError(data.error || 'Could not load weather data.');
      return;
    }

    renderWeather(data);
  } catch {
    renderError('Cannot connect to the server. Make sure it is running.');
  }
});