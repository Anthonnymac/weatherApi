let form = document.getElementByClassName("weather");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let lon = document.getElementByClassName("longi").value;

  let lat = document.getElementByClassName("lati").value;

  let key = document.getElementByClassName("keys").value;


  getWeather(lon, lat, key);
});

// let apikey = "390b9e58ac2622a7ebfdc89d11c7a46f";

async function getWeather(lon, lat, key) {
  let weatherEndpoint = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${key}`;

  try {
    let response = await fetch(weatherEndpoint);

    if (!response.ok) {
      console.log("API request was not successful");
    }

    let result = await response.json();
    console.log("Temprature is:",result.main.temp);

  } catch (error) {
    console.log(error);
  }
}
getWeather(lon, lat, key)
