export interface CurrentWeather {
  temperature_2m: number
  wind_speed_10m: number
  wind_direction_10m: number
  pressure_msl: number
  precipitation: number
}

export interface WeatherData {
    latitude: number
    longitude: number
    timezone: string
    current: CurrentWeather
}

export type RootStackParamList = {
    HomeScreen: undefined
    SearchScreen: undefined
    MapScreen: undefined
}