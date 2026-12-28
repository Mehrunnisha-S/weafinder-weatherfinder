import './style.css'

const GEOCODING_API = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_API = 'https://api.open-meteo.com/v1/forecast'
const LAST_CITY_KEY = 'weafinder-last-city'

const weatherCodeMap = {
  0: { label: 'Clear sky', detail: 'Ideal for a bright start', theme: 'clear', icon: 'sun' },
  1: { label: 'Mainly clear', detail: 'A little cloud, plenty of light', theme: 'clear', icon: 'sun' },
  2: { label: 'Partly cloudy', detail: 'Soft clouds passing through', theme: 'cloudy', icon: 'partly-cloudy' },
  3: { label: 'Overcast', detail: 'A quiet, cloud-filled sky', theme: 'cloudy', icon: 'cloud' },
  45: { label: 'Foggy', detail: 'Misty conditions nearby', theme: 'cloudy', icon: 'cloud' },
  48: { label: 'Rime fog', detail: 'Misty conditions nearby', theme: 'cloudy', icon: 'cloud' },
  51: { label: 'Light drizzle', detail: 'A gentle sprinkle is possible', theme: 'rain', icon: 'rain' },
  53: { label: 'Drizzle', detail: 'A gentle sprinkle is possible', theme: 'rain', icon: 'rain' },
  55: { label: 'Heavy drizzle', detail: 'Keep a light layer close', theme: 'rain', icon: 'rain' },
  56: { label: 'Freezing drizzle', detail: 'Cool and slick in places', theme: 'snow', icon: 'snow' },
  57: { label: 'Freezing drizzle', detail: 'Cool and slick in places', theme: 'snow', icon: 'snow' },
  61: { label: 'Light rain', detail: 'A few showers may pass by', theme: 'rain', icon: 'rain' },
  63: { label: 'Rain', detail: 'A few showers may pass by', theme: 'rain', icon: 'rain' },
  65: { label: 'Heavy rain', detail: 'An umbrella will be useful', theme: 'rain', icon: 'rain' },
  66: { label: 'Freezing rain', detail: 'Cool and slick in places', theme: 'snow', icon: 'snow' },
  67: { label: 'Freezing rain', detail: 'Cool and slick in places', theme: 'snow', icon: 'snow' },
  71: { label: 'Light snow', detail: 'A crisp, wintry day', theme: 'snow', icon: 'snow' },
  73: { label: 'Snow', detail: 'A crisp, wintry day', theme: 'snow', icon: 'snow' },
  75: { label: 'Heavy snow', detail: 'A crisp, wintry day', theme: 'snow', icon: 'snow' },
  77: { label: 'Snow grains', detail: 'A crisp, wintry day', theme: 'snow', icon: 'snow' },
  80: { label: 'Rain showers', detail: 'Short showers may pass by', theme: 'rain', icon: 'rain' },
  81: { label: 'Rain showers', detail: 'Short showers may pass by', theme: 'rain', icon: 'rain' },
  82: { label: 'Heavy showers', detail: 'Short showers may pass by', theme: 'rain', icon: 'rain' },
  85: { label: 'Snow showers', detail: 'A crisp, wintry day', theme: 'snow', icon: 'snow' },
  86: { label: 'Snow showers', detail: 'A crisp, wintry day', theme: 'snow', icon: 'snow' },
  95: { label: 'Thunderstorm', detail: 'Stay close to cover', theme: 'storm', icon: 'storm' },
  96: { label: 'Storm with hail', detail: 'Stay close to cover', theme: 'storm', icon: 'storm' },
  99: { label: 'Storm with hail', detail: 'Stay close to cover', theme: 'storm', icon: 'storm' },
}

const app = document.querySelector('#app')

app.innerHTML = `
  <div class="site-shell">
    <header class="site-header">
      <a class="brand" href="#welcome" aria-label="WeaFinder home">
        <span class="brand-mark" aria-hidden="true">${weatherIcon('sun')}</span>
        <span class="brand-copy">
          <strong>WeaFinder</strong>
          <small>Live weather, made simple</small>
        </span>
      </a>
      <nav class="top-nav" aria-label="Primary navigation">
        <a class="nav-link active" href="#welcome" data-view-link="welcome">Overview</a>
        <a class="nav-link" href="#dashboard" data-view-link="dashboard">Dashboard</a>
      </nav>
      <a class="header-action" href="#dashboard">
        <span>Open dashboard</span>
        <span aria-hidden="true">${weatherIcon('arrow')}</span>
      </a>
    </header>

    <main>
      <section class="view welcome-view is-active" id="welcome-view" aria-labelledby="welcome-title">
        <div class="welcome-grid">
          <div class="welcome-copy">
            <p class="eyebrow"><span class="eyebrow-dot"></span> A clearer way to plan your day</p>
            <h1 id="welcome-title">See what the sky has in store.</h1>
            <p class="welcome-description">Live conditions, thoughtful details, and a five-day outlook — all in one calm, easy-to-read view.</p>
            <div class="welcome-actions">
              <a class="button button-primary" href="#dashboard">
                <span>Check the forecast</span>
                <span aria-hidden="true">${weatherIcon('arrow')}</span>
              </a>
              <span class="secure-note">No account needed <span class="secure-dot"></span> Saved on this device</span>
            </div>
            <div class="last-place-message" id="last-place-message" hidden></div>
          </div>

          <div class="sky-preview" aria-label="Weather preview">
            <div class="preview-orbit orbit-one"></div>
            <div class="preview-orbit orbit-two"></div>
            <div class="preview-topline">
              <span class="preview-kicker">TODAY'S OUTLOOK</span>
              <span class="preview-status"><span class="status-pulse"></span> Live preview</span>
            </div>
            <div class="preview-center">
              <div class="preview-sun" aria-hidden="true">${weatherIcon('sun')}</div>
              <p class="preview-label">Clear &amp; bright</p>
              <strong>24<span>°</span></strong>
              <span class="preview-place">Somewhere beautiful</span>
            </div>
            <div class="preview-bottomline">
              <span><b>06:14</b> Sunrise</span>
              <span><b>18:42</b> Sunset</span>
            </div>
          </div>
        </div>

        <div class="feature-strip">
          <article class="feature-card">
            <span class="feature-icon icon-blue" aria-hidden="true">${weatherIcon('location')}</span>
            <div><span class="feature-label">Live conditions</span><h2>Know before you go.</h2><p>Current temperature and what it actually feels like outside.</p></div>
          </article>
          <article class="feature-card">
            <span class="feature-icon icon-yellow" aria-hidden="true">${weatherIcon('calendar')}</span>
            <div><span class="feature-label">Five-day outlook</span><h2>Plan with confidence.</h2><p>A simple view of the days ahead, highs, lows, and rain chances.</p></div>
          </article>
          <article class="feature-card">
            <span class="feature-icon icon-green" aria-hidden="true">${weatherIcon('bookmark')}</span>
            <div><span class="feature-label">Saved locally</span><h2>Pick up where you left off.</h2><p>Your latest city stays ready on this device for the next visit.</p></div>
          </article>
        </div>
      </section>

      <section class="view dashboard-view" id="dashboard-view" aria-labelledby="dashboard-title" hidden>
        <div class="dashboard-heading">
          <div>
            <p class="eyebrow"><span class="eyebrow-dot"></span> Your personal forecast</p>
            <h1 id="dashboard-title">Good to see you.</h1>
            <p class="dashboard-subtitle">Search a city to get a fresh, live look at the weather.</p>
          </div>
          <div class="last-updated" id="last-updated" hidden><span class="updated-dot"></span><span id="updated-copy">Updated just now</span></div>
        </div>

        <form class="search-panel" id="search-form" novalidate>
          <label class="search-label" for="city-search">Where are you headed?</label>
          <div class="search-controls">
            <div class="input-wrap">
              <span class="input-icon" aria-hidden="true">${weatherIcon('search')}</span>
              <input id="city-search" name="city" type="search" placeholder="Search for a city" autocomplete="off" spellcheck="false" />
              <button class="clear-button" id="clear-search" type="button" aria-label="Clear city search" hidden>${weatherIcon('close')}</button>
            </div>
            <button class="button button-primary search-button" id="search-button" type="submit">
              <span class="button-label">Find weather</span>
              <span class="button-loader" aria-hidden="true"></span>
            </button>
          </div>
          <div class="search-meta"><span id="status-message" role="status" aria-live="polite">Search for any city around the world.</span><span class="api-note">Powered by Open-Meteo <span aria-hidden="true">·</span> No API key</span></div>
        </form>

        <div class="weather-content" id="weather-content" hidden>
          <article class="current-weather-card" id="current-weather-card">
            <div class="current-weather-main">
              <div class="location-line"><span class="location-pin" aria-hidden="true">${weatherIcon('location')}</span><span id="current-location">—</span></div>
              <p class="current-date" id="current-date">—</p>
              <div class="current-condition-row">
                <span class="large-weather-icon" id="current-icon" aria-hidden="true"></span>
                <div><div class="current-temperature"><span id="current-temperature">—</span><sup>°C</sup></div><p class="current-condition" id="current-condition">—</p></div>
              </div>
            </div>
            <div class="current-weather-side">
              <span class="side-label">A quiet moment in the sky</span>
              <p id="current-detail">—</p>
              <div class="weather-metrics">
                <div class="metric"><span class="metric-icon" aria-hidden="true">${weatherIcon('thermometer')}</span><span class="metric-name">Feels like</span><strong id="feels-like">—</strong></div>
                <div class="metric"><span class="metric-icon" aria-hidden="true">${weatherIcon('drop')}</span><span class="metric-name">Humidity</span><strong id="humidity">—</strong></div>
                <div class="metric"><span class="metric-icon" aria-hidden="true">${weatherIcon('wind')}</span><span class="metric-name">Wind</span><strong id="wind-speed">—</strong></div>
              </div>
            </div>
          </article>

          <section class="forecast-section" aria-labelledby="forecast-title">
            <div class="section-heading"><div><p class="section-kicker">THE WEEK AHEAD</p><h2 id="forecast-title">Five-day forecast</h2></div><span class="temperature-key"><span class="key-high"></span> High <span class="key-low"></span> Low</span></div>
            <div class="forecast-grid" id="forecast-grid"></div>
          </section>

          <section class="details-row">
            <article class="details-card daylight-card"><div class="details-card-heading"><span class="details-icon sun-details" aria-hidden="true">${weatherIcon('sun')}</span><div><span class="details-label">Daylight</span><h2>Make the most of it</h2></div></div><div class="daylight-times"><div><span>Sunrise</span><strong id="sunrise">—</strong></div><div class="daylight-track"><span></span></div><div class="align-right"><span>Sunset</span><strong id="sunset">—</strong></div></div></article>
            <article class="details-card advice-card"><span class="details-icon advice-details" aria-hidden="true">${weatherIcon('spark')}</span><div><span class="details-label">Aeris says</span><h2 id="advice-title">A considered forecast</h2><p id="advice-copy">Search for a city to receive a little guidance for the day ahead.</p></div></article>
          </section>
        </div>

        <div class="empty-state" id="empty-state">
          <div class="empty-illustration" aria-hidden="true"><span class="empty-cloud">${weatherIcon('cloud')}</span><span class="empty-spark">${weatherIcon('spark')}</span></div>
          <h2>Your forecast is waiting.</h2>
          <p>Enter a city above and we’ll bring the sky to you.</p>
        </div>
      </section>
    </main>

    <footer class="site-footer"><span><strong>WeaFinder</strong> / made for better days outside</span><span>Weather data by Open-Meteo</span></footer>
  </div>
`

function weatherIcon(type) {
  const icons = {
    sun: '<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="8.5" fill="currentColor"/><path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.56 10.56l4.24 4.24M33.2 33.2l4.24 4.24M37.44 10.56l-4.24 4.24M14.8 33.2l-4.24 4.24" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>',
    cloud: '<svg viewBox="0 0 48 48" fill="none"><path d="M14.5 34.5h20.8a7.2 7.2 0 0 0 1-14.33A12.55 12.55 0 0 0 12 22.5c0 .5.03 1 .1 1.48a5.3 5.3 0 0 0 2.4 10.52Z" fill="currentColor"/></svg>',
    'partly-cloudy': '<svg viewBox="0 0 48 48" fill="none"><circle cx="20" cy="19" r="7" fill="currentColor"/><path d="M20 7v3M20 28v3M8 19h3M29 19h3M11.5 10.5l2.2 2.2M28.5 10.5l-2.2 2.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M17 37h18.3a6.7 6.7 0 0 0 .8-13.35A11.5 11.5 0 0 0 14 25c0 .46.03.9.08 1.34A4.9 4.9 0 0 0 17 37Z" fill="currentColor"/></svg>',
    rain: '<svg viewBox="0 0 48 48" fill="none"><path d="M14.5 28.5h20.8a7.2 7.2 0 0 0 1-14.33A12.55 12.55 0 0 0 12 16.5c0 .5.03 1 .1 1.48a5.3 5.3 0 0 0 2.4 10.52Z" fill="currentColor"/><path d="m17 34-2 5M25 34l-2 5M33 34l-2 5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>',
    snow: '<svg viewBox="0 0 48 48" fill="none"><path d="M14.5 27.5h20.8a7.2 7.2 0 0 0 1-14.33A12.55 12.55 0 0 0 12 15.5c0 .5.03 1 .1 1.48a5.3 5.3 0 0 0 2.4 10.52Z" fill="currentColor"/><path d="M17 35h.01M25 35h.01M33 35h.01" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>',
    storm: '<svg viewBox="0 0 48 48" fill="none"><path d="M14.5 27.5h20.8a7.2 7.2 0 0 0 1-14.33A12.55 12.55 0 0 0 12 15.5c0 .5.03 1 .1 1.48a5.3 5.3 0 0 0 2.4 10.52Z" fill="currentColor"/><path d="m26 30-5 8h5l-3 7 8-10h-5l4-5h-4Z" fill="currentColor"/></svg>',
    arrow: '<svg viewBox="0 0 20 20" fill="none"><path d="M4 10h11M10.5 4.5 16 10l-5.5 5.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    location: '<svg viewBox="0 0 24 24" fill="none"><path d="M19 10.2c0 5.2-7 10-7 10s-7-4.8-7-10a7 7 0 1 1 14 0Z" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="10" r="2.3" stroke="currentColor" stroke-width="1.8"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="5.5" width="16" height="15" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M8 3.5v4M16 3.5v4M4 10h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" fill="none"><path d="M6.5 4.5A2.5 2.5 0 0 1 9 2h6a2.5 2.5 0 0 1 2.5 2.5V21L12 17.4 6.5 21V4.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none"><circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 4.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none"><path d="m7 7 10 10M17 7 7 17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    thermometer: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 13.5V5a2.5 2.5 0 0 0-5 0v8.5a4.8 4.8 0 1 0 5 0Z" stroke="currentColor" stroke-width="1.7"/><path d="M9.5 6v9M9.5 17.5v.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    drop: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3.5S6.5 10 6.5 14.2a5.5 5.5 0 0 0 11 0C17.5 10 12 3.5 12 3.5Z" stroke="currentColor" stroke-width="1.8"/><path d="M9.5 15.5a2.5 2.5 0 0 0 2 1.3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    wind: '<svg viewBox="0 0 24 24" fill="none"><path d="M3.5 8.5h10a2.5 2.5 0 1 0-2.5-2.5M3.5 12h15a2 2 0 1 1-2 2M3.5 15.5h9a2.5 2.5 0 1 1-2.5 2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3v5M12 16v5M3 12h5M16 12h5M5.64 5.64l3.54 3.54M14.82 14.82l3.54 3.54M18.36 5.64l-3.54 3.54M9.18 14.82l-3.54 3.54" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  }
  return icons[type] || icons.cloud
}

const elements = {
  body: document.body,
  welcomeView: document.querySelector('#welcome-view'),
  dashboardView: document.querySelector('#dashboard-view'),
  navLinks: document.querySelectorAll('[data-view-link]'),
  lastPlaceMessage: document.querySelector('#last-place-message'),
  searchForm: document.querySelector('#search-form'),
  citySearch: document.querySelector('#city-search'),
  clearSearch: document.querySelector('#clear-search'),
  searchButton: document.querySelector('#search-button'),
  statusMessage: document.querySelector('#status-message'),
  weatherContent: document.querySelector('#weather-content'),
  emptyState: document.querySelector('#empty-state'),
  currentWeatherCard: document.querySelector('#current-weather-card'),
  currentLocation: document.querySelector('#current-location'),
  currentDate: document.querySelector('#current-date'),
  currentIcon: document.querySelector('#current-icon'),
  currentTemperature: document.querySelector('#current-temperature'),
  currentCondition: document.querySelector('#current-condition'),
  currentDetail: document.querySelector('#current-detail'),
  feelsLike: document.querySelector('#feels-like'),
  humidity: document.querySelector('#humidity'),
  windSpeed: document.querySelector('#wind-speed'),
  forecastGrid: document.querySelector('#forecast-grid'),
  sunrise: document.querySelector('#sunrise'),
  sunset: document.querySelector('#sunset'),
  adviceTitle: document.querySelector('#advice-title'),
  adviceCopy: document.querySelector('#advice-copy'),
  lastUpdated: document.querySelector('#last-updated'),
  updatedCopy: document.querySelector('#updated-copy'),
}

let currentRequest = 0
let activeWeather = null

function getWeatherInfo(code) {
  return weatherCodeMap[code] || { label: 'Changing skies', detail: 'Conditions are shifting nearby', theme: 'cloudy', icon: 'cloud' }
}

async function findCity(name) {
  const params = new URLSearchParams({ name, count: '1', language: 'en', format: 'json' })
  const response = await fetch(`${GEOCODING_API}?${params.toString()}`)
  if (!response.ok) throw new Error('The city search is unavailable right now.')
  const data = await response.json()
  if (!data.results || !data.results.length) throw new Error("We couldn't find that city. Try a nearby city or check the spelling.")
  const city = data.results[0]
  return { name: city.name, country: city.country, admin: city.admin1, latitude: city.latitude, longitude: city.longitude }
}

async function getWeather(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset',
    forecast_days: '5',
    timezone: 'auto',
  })
  const response = await fetch(`${FORECAST_API}?${params.toString()}`)
  if (!response.ok) throw new Error('The forecast could not be loaded right now.')
  return response.json()
}

function formatDay(dateString, options) {
  return new Date(`${dateString}T12:00:00`).toLocaleDateString(undefined, options)
}

function formatTime(dateString) {
  return new Date(dateString).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })
}

function getSavedCity() {
  try {
    return JSON.parse(localStorage.getItem(LAST_CITY_KEY) || 'null')
  } catch {
    return null
  }
}

function setStatus(message, type = '') {
  elements.statusMessage.textContent = message
  elements.statusMessage.className = type ? `status-${type}` : ''
}

function resetDashboard() {
  currentRequest += 1
  activeWeather = null
  elements.citySearch.value = ''
  elements.clearSearch.hidden = true
  elements.weatherContent.hidden = true
  elements.emptyState.hidden = false
  elements.lastUpdated.hidden = true
  setStatus('Search for any city around the world.')
  delete elements.body.dataset.weather
}

function setView(viewName) {
  const dashboardActive = viewName === 'dashboard'
  elements.welcomeView.classList.toggle('is-active', !dashboardActive)
  elements.dashboardView.classList.toggle('is-active', dashboardActive)
  elements.welcomeView.hidden = dashboardActive
  elements.dashboardView.hidden = !dashboardActive
  elements.navLinks.forEach((link) => link.classList.toggle('active', link.dataset.viewLink === viewName))
  if (dashboardActive) {
    resetDashboard()
    elements.citySearch.focus({ preventScroll: true })
  }
}

function renderCurrentWeather(city, weather) {
  const current = weather.current
  const info = getWeatherInfo(current.weather_code)
  const unit = weather.current_units?.temperature_2m || '°C'
  elements.body.dataset.weather = info.theme
  elements.currentWeatherCard.dataset.weather = info.theme
  elements.currentLocation.textContent = `${city.name}, ${city.country}`
  elements.currentDate.textContent = `${formatDay(weather.daily.time[0], { weekday: 'long', month: 'long', day: 'numeric' })} · Local time`
  elements.currentIcon.innerHTML = weatherIcon(info.icon)
  elements.currentTemperature.textContent = Math.round(current.temperature_2m)
  elements.currentTemperature.nextElementSibling.textContent = unit
  elements.currentCondition.textContent = info.label
  elements.currentDetail.textContent = info.detail
  elements.feelsLike.textContent = `${Math.round(current.apparent_temperature)}${unit}`
  elements.humidity.textContent = `${current.relative_humidity_2m}%`
  elements.windSpeed.textContent = `${Math.round(current.wind_speed_10m)} km/h`
  elements.sunrise.textContent = formatTime(weather.daily.sunrise[0])
  elements.sunset.textContent = formatTime(weather.daily.sunset[0])
  elements.adviceTitle.textContent = getAdviceTitle(info.theme, current.temperature_2m)
  elements.adviceCopy.textContent = getAdviceCopy(info.theme, current.precipitation)
}

function renderForecast(weather) {
  const unit = weather.daily_units?.temperature_2m_max || '°C'
  elements.forecastGrid.innerHTML = ''
  weather.daily.time.forEach((date, index) => {
    const info = getWeatherInfo(weather.daily.weather_code[index])
    const card = document.createElement('article')
    card.className = `forecast-card${index === 0 ? ' is-today' : ''}`
    card.innerHTML = `<span class="forecast-day"></span><span class="forecast-icon" aria-hidden="true">${weatherIcon(info.icon)}</span><strong class="forecast-condition"></strong><div class="forecast-temperatures"><span class="forecast-high"></span><span class="forecast-low"></span></div><span class="rain-chance" ${weather.daily.precipitation_probability_max[index] === 0 ? 'hidden' : ''}><span class="rain-mini-icon" aria-hidden="true">${weatherIcon('drop')}</span><span class="rain-value"></span></span>`
    card.querySelector('.forecast-day').textContent = index === 0 ? 'Today' : formatDay(date, { weekday: 'short' })
    card.querySelector('.forecast-condition').textContent = info.label
    card.querySelector('.forecast-high').textContent = `${Math.round(weather.daily.temperature_2m_max[index])}${unit}`
    card.querySelector('.forecast-low').textContent = `${Math.round(weather.daily.temperature_2m_min[index])}${unit}`
    card.querySelector('.rain-value').textContent = `${weather.daily.precipitation_probability_max[index]}%`
    elements.forecastGrid.appendChild(card)
  })
}

function getAdviceTitle(theme, temperature) {
  if (theme === 'rain') return 'A little cover will help'
  if (theme === 'snow') return 'Layer up and take it slow'
  if (theme === 'storm') return 'Keep plans close to home'
  if (temperature >= 28) return 'Keep water close today'
  if (temperature <= 10) return 'A warm layer is a good idea'
  return 'A considered forecast'
}

function getAdviceCopy(theme, precipitation) {
  if (theme === 'rain') return precipitation > 0 ? 'The sky is already making a little noise. An umbrella will make the next outing easier.' : 'There may be a few showers later. Keep a light layer close, just in case.'
  if (theme === 'snow') return 'Cool air and wintry conditions are on the way. Dress warmly and leave a little extra time.'
  if (theme === 'storm') return 'Conditions may change quickly. If you are heading out, keep an eye on the sky and stay near shelter.'
  return 'The outlook is looking friendly. A good day for an open window, a walk, or whatever gets you outside.'
}

async function loadWeather(query) {
  const requestId = ++currentRequest
  const trimmedQuery = query.trim()
  if (!trimmedQuery) {
    setStatus('Tell us a city to get started.', 'error')
    elements.citySearch.focus()
    return
  }

  elements.searchButton.disabled = true
  elements.searchButton.classList.add('is-loading')
  elements.weatherContent.hidden = true
  elements.emptyState.hidden = true
  setStatus('Looking up the latest conditions…', 'loading')

  try {
    const city = await findCity(trimmedQuery)
    const weather = await getWeather(city.latitude, city.longitude)
    if (requestId !== currentRequest) return
    activeWeather = { city, weather }
    localStorage.setItem(LAST_CITY_KEY, JSON.stringify({ name: city.name, country: city.country, latitude: city.latitude, longitude: city.longitude }))
    renderCurrentWeather(city, weather)
    renderForecast(weather)
    elements.weatherContent.hidden = false
    elements.emptyState.hidden = true
    elements.lastUpdated.hidden = false
    elements.updatedCopy.textContent = `Updated just now · ${weather.timezone_abbreviation || weather.timezone}`
    setStatus(`Showing live weather for ${city.name}.`, 'success')
  } catch (error) {
    if (requestId !== currentRequest) return
    const message = error instanceof TypeError ? 'The network seems unavailable. Check your connection and try again.' : error.message
    setStatus(message, 'error')
    elements.weatherContent.hidden = true
    elements.emptyState.hidden = false
  } finally {
    if (requestId === currentRequest) {
      elements.searchButton.disabled = false
      elements.searchButton.classList.remove('is-loading')
    }
  }
}

elements.searchForm.addEventListener('submit', (event) => {
  event.preventDefault()
  loadWeather(elements.citySearch.value)
})

elements.citySearch.addEventListener('input', () => {
  elements.clearSearch.hidden = !elements.citySearch.value
})

elements.clearSearch.addEventListener('click', () => {
  elements.citySearch.value = ''
  elements.clearSearch.hidden = true
  elements.citySearch.focus()
})

window.addEventListener('hashchange', () => setView(window.location.hash === '#dashboard' ? 'dashboard' : 'welcome'))

const savedCity = getSavedCity()
if (savedCity) {
  elements.lastPlaceMessage.hidden = false
  elements.lastPlaceMessage.innerHTML = `<span class="last-place-icon" aria-hidden="true">${weatherIcon('bookmark')}</span><span>Ready for your latest place: <strong></strong></span><a href="#dashboard">Open forecast</a>`
  elements.lastPlaceMessage.querySelector('strong').textContent = savedCity.name
}

if (window.location.hash === '#dashboard') {
  setView('dashboard')
} else {
  setView('welcome')
}
