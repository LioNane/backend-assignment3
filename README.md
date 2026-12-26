# Assignment 3

## Installation

1. Clone or download the project.
2. Install dependencies:

```bash
npm install
```

## Running the Application

Start the server:

```bash
npm start
```

The application will run on `http://localhost:3000`.

## API Endpoints

### 1. Get latest weather for a city
- **Endpoint:** `GET /api/weather?city=Astana`
- **Success:** `200 OK` (returns the latest sample observation)
- **Errors:** `400 Bad Request` (missing city), `404 Not Found` (unknown city)

### 2. Get city information
- **Endpoint:** `GET /api/cities/:city`
- **Example:** `GET /api/cities/Astana`
- **Success:** `200 OK` (returns city name, country code, and coordinates)
- **Errors:** `404 Not Found` (unsupported city)

### 3. Add a new weather observation
- **Endpoint:** `POST /api/weather`
- **Headers:** `Content-Type: application/json`
- **Example request body:**

```json
{
  "city": "Astana",
  "temperatureC": -8,
  "description": "Cloudy",
  "humidity": 70,
  "windSpeedMps": 4.5
}
```

- **Success:** `201 Created` (appends the new observation in memory)
- **Errors:** `400 Bad Request` (invalid fields or malformed JSON), `404 Not Found` (unsupported city)

## API Test Screenshots

1. **`GET /api/weather?city=Astana` (200 OK)**
   ![GET Weather Astana 200](screenshots/1_get_weather_astana_200.png)

2. **`GET /api/weather` — Missing city (400 Bad Request)**
   ![GET Weather Missing City 400](screenshots/2_get_weather_400.png)

3. **`GET /api/weather?city=Unknown` — City not found (404 Not Found)**
   ![GET Weather Unknown 404](screenshots/3_get_weather_unknown_404.png)

4. **`GET /api/cities/Astana` (200 OK)**
   ![GET Cities Astana 200](screenshots/4_get_cities_astana_200.png)

5. **`POST /api/weather` — Valid JSON (201 Created)**
   ![POST Weather Valid 201](screenshots/5_post_weather_astana_valid_201.png)

6. **`POST /api/weather` — Invalid fields (400 Bad Request)**
   ![POST Weather Invalid 400](screenshots/6_post_weather_invalid_400.png)

7. **`GET /api/weather?city=Astana` — After POST (200 OK)**
   ![GET Weather Astana After POST 200](screenshots/7_get_weather_astana_after_post_200.png)

8. **`GET /api/unknown` — Route not found (404 Not Found)**
   ![GET Unknown Route 404](screenshots/8_get_unknown_404.png)

## Project Structure

```text
├── controllers/
│   └── weatherController.js   
├── data/
│   └── weatherData.js         
├── middleware/
│   ├── errorHandler.js        
│   ├── logger.js              
│   └── validateWeather.js     
├── public/
│   ├── index.html             
│   ├── script.js              
│   └── style.css              
├── routes/
│   └── weatherRoutes.js  
├── screenshots/     
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js                  
```