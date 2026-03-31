import { API_KEY } from "./config.js";

async function fetchWeather(city) {
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=7&lang=pt`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Erro ao buscar dados da API");
    }

    const data = await response.json();
    return data;
}

export async function getWeatherData(city = "Berlim") {
    try {
        const apiData = await fetchWeather(city);

        const current = apiData.current;
        const location = apiData.location;
        const forecast = apiData.forecast.forecastday;

        return {
            city: location.name,
            country: location.country,
            date: location.localtime,

            icon: `https:${current.condition.icon}`,
            temperature: Math.round(current.temp_c),
            feelsLike: Math.round(current.feelslike_c),
            humidity: current.humidity,
            wind: current.wind_kph,
            precipitation: current.precip_mm,

            daily: forecast.map(day => ({
                day: new Date(day.date + "T00:00:00")
                    .toLocaleDateString("pt-BR", { weekday: "short" }),
                icon: `https:${day.day.condition.icon}`,
                max: Math.round(day.day.maxtemp_c),
                min: Math.round(day.day.mintemp_c)
            })),

            hourly: forecast[0].hour.slice(0, 8).map(hour => ({
                icon: `https:${hour.condition.icon}`,
                time: hour.time.split(" ")[1],
                temp: Math.round(hour.temp_c),
            }))
        };

    } catch (error) {
        console.error("Erro ao obter clima:", error);
        return null;
    }
}