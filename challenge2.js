var weatherForecast = [
  {
    day: "Today",
    temperature: {
      high: 55,
      low: 32,
    },
    conditions: "sunny",
    astronomy: {
      sunrise: "7:43 AM",
      sunset: "5:09 PM",
    },
  },
  {
    day: "Saturday",
    temperature: {
      high: 50,
      low: 29,
    },
    conditions: "cloudy",
    astronomy: {
      sunrise: "7:44 AM",
      sunset: "5:08 PM",
    },
  },
  {
    day: "Sunday",
    temperature: {
      high: 47,
      low: 35,
    },
    conditions: "chance of rain",
    astronomy: {
      sunrise: "7:45 AM",
      sunset: "5:07 PM",
    },
  },
];

// Log today's weather conditions to the console.
for (let index = 0; index < weatherForecast.length; index++) {
  if (weatherForecast[index].day === "Today") {
    console.log(
      "Today's weather conditions are: ",
      weatherForecast[index].conditions,
    );
  }
}
// Log Saturday's high temperature to the console.
for (let index = 0; index < weatherForecast.length; index++) {
  if (weatherForecast[index].day === "Saturday") {
    console.log(
      "Saturday's high temperature is: ",
      weatherForecast[index].temperature.high,
    );
  }
}
// Log Saturday's sunrise time to the console.
for (let index = 0; index < weatherForecast.length; index++) {
  if (weatherForecast[index].day === "Saturday") {
    console.log(
      "Saturday's sunrise time is: ",
      weatherForecast[index].astronomy.sunrise,
    );
  }
}
// Log Sunday's conditions to the console.
for (let index = 0; index < weatherForecast.length; index++) {
  if (weatherForecast[index].day === "Sunday") {
    console.log("Sunday's conditions are: ", weatherForecast[index].conditions);
  }
}
// Log Sunday's sunset time to the console.
for (let index = 0; index < weatherForecast.length; index++) {
  if (weatherForecast[index].day === "Sunday") {
    console.log(
      "Sunday's sunset time is: ",
      weatherForecast[index].astronomy.sunset,
    );
  }
}
// Use string template literals to build few sentences about the weather forecast for Sunday.
// (Example: "The high on Sunday will be 47 and the low will be 35. We're predicting a chance of rain. The sun will rise at 7:45 AM and set at 5:07 PM.")
for (let index = 0; index < weatherForecast.length; index++) {
  if (weatherForecast[index].day === "Sunday") {
    console.log(
      `The high on Sunday will be ${weatherForecast[index].temperature.high} and the low will be ${weatherForecast[index].temperature.low}. We're predicting a chance of rain. The sun will rise at ${weatherForecast[index].astronomy.sunrise} and set at ${weatherForecast[index].astronomy.sunset}.`,
    );
  }
}
