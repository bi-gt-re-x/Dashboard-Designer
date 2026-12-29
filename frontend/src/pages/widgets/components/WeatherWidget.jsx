import { Cloud, CloudRain, CloudSun, Sun } from 'lucide-react'

import WidgetHeader from './WidgetHeader.jsx'

const ICONS = { sun: Sun, partly: CloudSun, cloud: Cloud, rain: CloudRain }

export default function WeatherWidget({ widget }) {
  const weather = widget.data

  // TODO: load the weather for settings.location. Until then it shows widget.data.
  if (!weather) {
    return (
      <>
        <WidgetHeader title={widget.title} />
        <p className="hint">No weather data yet.</p>
      </>
    )
  }

  const Icon = ICONS[weather.icon] ?? Cloud

  return (
    <>
      <WidgetHeader title={widget.title} />
      <div className="weather__now">
        <Icon className="icon" aria-hidden="true" />
        <div>
          <strong>{weather.temperature}°</strong>
          <p className="hint">{weather.summary}</p>
        </div>
      </div>
      <ul className="weather__forecast">
        {weather.forecast.map((day) => {
          const DayIcon = ICONS[day.icon] ?? Cloud
          return (
            <li key={day.label}>
              {day.label}
              <DayIcon className="icon" aria-hidden="true" />
              <strong>{day.high}°</strong>
            </li>
          )
        })}
      </ul>
    </>
  )
}
