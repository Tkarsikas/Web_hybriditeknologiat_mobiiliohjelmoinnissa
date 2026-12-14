import { useEffect, useState } from "react"
import { WeatherData } from "../types/types"

interface WeatherProps {
  latitude?: number
  longitude?: number
}

export const useWeather = ({ latitude, longitude }: WeatherProps) => {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (latitude === undefined || longitude === undefined) {
      setWeather(null)
      setError(null)
      setLoading(false)
      return
    }

    let isCurrentRequest = true
    const fetchWeather = async () => {
      setLoading(true)
      setWeather(null)
      setError(null)

      try {
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast` +
            `?latitude=${latitude}` +
            `&longitude=${longitude}` +
            `&current=temperature_2m,wind_speed_10m,` +
            `wind_direction_10m,pressure_msl,precipitation` +
            `&wind_speed_unit=ms&timezone=auto`,
        )

        if (!response.ok) {
          throw new Error("Failed to fetch weather")
        }

        const data: WeatherData = await response.json()

        if (isCurrentRequest) {
          setWeather(data)
        }
      } catch (error) {
        if (isCurrentRequest) {
          setError(
            error instanceof Error
              ? error.message
              : "Säätietojen haku epäonnistui.",
          )
        }
      } finally {
        if (isCurrentRequest) {
          setLoading(false)
        }
      }
    }
    fetchWeather()
    return () => {
      isCurrentRequest = false
    }
  }, [latitude, longitude])

  return { weather, loading, error }
}
