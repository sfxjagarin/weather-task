# Weather Proxy Service

A NestJS-based proxy that fetches weather data from OpenWeatherMap with local in-memory caching (10-minute TTL).

## Setup

1. Obtain a free API key from [OpenWeatherMap](https://openweathermap.org/api).
2. Create a `.env` file in the project root:

```env
WEATHER_API_KEY=your_api_key_here
WEATHER_BASE_URL=https://api.openweathermap.org/data/2.5