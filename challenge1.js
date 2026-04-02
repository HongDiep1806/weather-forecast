var todaysWeather = {
  temperature: {
    high: 57,
    low: 29
  },
  conditions: "sunny",
  astronomy: {
    sunrise: "7:00 AM",
    sunset: "4:50 PM"
  }
}
// Log today's high temperature to the console.
console.log("Today's high temperature is: ", todaysWeather.temperature.high);
// Log today's low temperature to the console.
console.log("Today's low temperature is: ", todaysWeather.temperature.low);
// Log today's conditions to the console.
console.log("Today's conditions are: ", todaysWeather.conditions);
// Log today's sunrise time to the console.
console.log("Today's sunrise time is: ", todaysWeather.astronomy.sunrise);
// Use string template literals to create a more detailed description of today's weather.
console.log(`Today's high temperature is ${todaysWeather.temperature.high} degrees, the low is ${todaysWeather.temperature.low} degrees, and the conditions are ${todaysWeather.conditions}. The sun will rise at ${todaysWeather.astronomy.sunrise} and set at ${todaysWeather.astronomy.sunset}.`)
