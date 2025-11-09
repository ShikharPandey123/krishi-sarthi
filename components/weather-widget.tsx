"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Thermometer, Droplets, Wind, Eye, Sun, Cloud, CloudRain, MapPin, RefreshCw } from "lucide-react"

interface WeatherData {
  location: string
  temperature: number
  humidity: number
  windSpeed: number
  visibility: number
  condition: string
  icon: "sun" | "cloud" | "rain"
  forecast: {
    day: string
    high: number
    low: number
    condition: string
    icon: "sun" | "cloud" | "rain"
  }[]
}

const mockWeatherData: WeatherData = {
  location: "Delhi, India",
  temperature: 28,
  humidity: 65,
  windSpeed: 12,
  visibility: 8,
  condition: "Partly Cloudy",
  icon: "cloud",
  forecast: [
    { day: "Today", high: 32, low: 24, condition: "Sunny", icon: "sun" },
    { day: "Tomorrow", high: 30, low: 22, condition: "Cloudy", icon: "cloud" },
    { day: "Wed", high: 28, low: 20, condition: "Rain", icon: "rain" },
    { day: "Thu", high: 26, low: 18, condition: "Rain", icon: "rain" },
    { day: "Fri", high: 29, low: 21, condition: "Sunny", icon: "sun" },
  ],
}

export function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData>(mockWeatherData)
  const [isLoading, setIsLoading] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

  const refreshWeather = async () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setWeather(mockWeatherData)
      setLastUpdated(new Date())
      setIsLoading(false)
    }, 1000)
  }

  const getWeatherIcon = (icon: string) => {
    switch (icon) {
      case "sun":
        return <Sun className="h-6 w-6 text-yellow-500" />
      case "cloud":
        return <Cloud className="h-6 w-6 text-gray-500" />
      case "rain":
        return <CloudRain className="h-6 w-6 text-blue-500" />
      default:
        return <Sun className="h-6 w-6 text-yellow-500" />
    }
  }

  const getSmallWeatherIcon = (icon: string) => {
    switch (icon) {
      case "sun":
        return <Sun className="h-4 w-4 text-yellow-500" />
      case "cloud":
        return <Cloud className="h-4 w-4 text-gray-500" />
      case "rain":
        return <CloudRain className="h-4 w-4 text-blue-500" />
      default:
        return <Sun className="h-4 w-4 text-yellow-500" />
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center space-x-2">
              <Thermometer className="h-5 w-5 text-primary" />
              <span>Weather Conditions</span>
            </CardTitle>
            <CardDescription className="flex items-center space-x-1">
              <MapPin className="h-3 w-3" />
              <span>{weather.location}</span>
            </CardDescription>
          </div>
          <Button variant="ghost" size="sm" onClick={refreshWeather} disabled={isLoading}>
            <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current Weather */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {getWeatherIcon(weather.icon)}
            <div>
              <div className="text-3xl font-bold text-primary">{weather.temperature}°C</div>
              <div className="text-sm text-muted-foreground">{weather.condition}</div>
            </div>
          </div>
        </div>

        {/* Weather Details */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <Droplets className="h-5 w-5 text-blue-500 mx-auto mb-1" />
            <div className="text-lg font-semibold text-primary">{weather.humidity}%</div>
            <div className="text-xs text-muted-foreground">Humidity</div>
          </div>
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <Wind className="h-5 w-5 text-green-500 mx-auto mb-1" />
            <div className="text-lg font-semibold text-primary">{weather.windSpeed} km/h</div>
            <div className="text-xs text-muted-foreground">Wind Speed</div>
          </div>
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <Eye className="h-5 w-5 text-purple-500 mx-auto mb-1" />
            <div className="text-lg font-semibold text-primary">{weather.visibility} km</div>
            <div className="text-xs text-muted-foreground">Visibility</div>
          </div>
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <Thermometer className="h-5 w-5 text-red-500 mx-auto mb-1" />
            <div className="text-lg font-semibold text-primary">Good</div>
            <div className="text-xs text-muted-foreground">Crop Conditions</div>
          </div>
        </div>

        {/* 5-Day Forecast */}
        <div className="space-y-3">
          <h4 className="font-semibold text-sm">5-Day Forecast</h4>
          <div className="grid grid-cols-5 gap-2">
            {weather.forecast.map((day, index) => (
              <div key={index} className="text-center p-2 bg-muted/20 rounded-lg">
                <div className="text-xs font-medium mb-1">{day.day}</div>
                <div className="flex justify-center mb-1">{getSmallWeatherIcon(day.icon)}</div>
                <div className="text-xs">
                  <div className="font-semibold">{day.high}°</div>
                  <div className="text-muted-foreground">{day.low}°</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Last Updated */}
        <div className="text-xs text-muted-foreground text-center">
          Last updated: {lastUpdated.toLocaleTimeString()}
        </div>
      </CardContent>
    </Card>
  )
}
