# Weather App

A modern, responsive weather application built with React. Get real-time weather data and a 5-day forecast for any city worldwide, or auto-detect your location.

## Features

- **City Search** - Search weather by city name with instant results
- **Geolocation** - Auto-detect your location on page load or via button
- **Current Weather** - Temperature, condition, feels-like, humidity, and wind speed
- **5-Day Forecast** - Daily high/low temperatures with weather icons
- **Unit Toggle** - Switch between Celsius and Fahrenheit (persisted in localStorage)
- **Responsive Design** - Glass-morphism UI that works on all screen sizes
- **Smooth Animations** - Fade-in transitions for weather data

## Tech Stack

- **React 19** - UI framework
- **Vite 6** - Build tool & dev server
- **Tailwind CSS 3** - Utility-first styling
- **WeatherAPI.com** - Weather data provider

## Getting Started

### Prerequisites

- Node.js 18+

### Installation

```bash
git clone https://github.com/hshahmca11/weather-app.git
cd weather-app
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
weather-app/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx       # City search input + location button
│   │   ├── CurrentWeather.jsx  # Current weather display
│   │   ├── Forecast.jsx        # 5-day forecast container
│   │   ├── ForecastCard.jsx    # Individual forecast day card
│   │   ├── UnitToggle.jsx      # °C / °F toggle button
│   │   └── LoadingSpinner.jsx  # Loading indicator
│   ├── hooks/
│   │   └── useWeather.js       # Weather state management hook
│   ├── utils/
│   │   └── api.js              # WeatherAPI fetch functions
│   ├── App.jsx                 # Main application layout
│   ├── main.jsx                # Entry point
│   └── index.css               # Tailwind imports + animations
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## API

This app uses [WeatherAPI.com](https://www.weatherapi.com/) for weather data. The free tier provides current weather and 3-day forecast (5-day with paid plan).

## License

This project is private and not licensed for public use.
