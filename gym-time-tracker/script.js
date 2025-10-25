const getCurrentHours = new Date().getHours();
function greetUser(name) { 
if (getCurrentHours < 12){
return `Good Morning ${name}`;
} else if (getCurrentHours < 18){
return `Good Afternoon ${name}`;
} else {
return `Good Evening ${name}`;
}


}function showRealTime() {
  const now = new Date();
  const timeString = now.toLocaleTimeString("en-Us",{ hour: "2-digit", minute: "2-digit", second: "2-digit" });
document.getElementById("today-date").innerText  = timeString;
}
setInterval(showRealTime, 1000);
  

setInterval(() => {
  document.getElementById("greeting").innerText = greetUser("TrainWithSteve");
}, 1);

async function getWeather(city){
const apiKey = "909e21ec25d8b51b75e6b21183eadb8d";
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

try {
const response = await fetch(url);
const data = await response.json();

if (data.cod === 200) {
  const temp = data.main.temp;
  const condition = data.weather[0].description;
  document.getElementById("weather").innerText = `Currently ${temp}°C with ${condition} in ${city}`;
} else {
  document.getElementById("weather").innerText = "Weather data not found.";
}


} catch (error) {
document.getElementById("weather").innerText = "Error fetching weather data.";
}
}

getWeather("Murang'a,Kenya");

