const apiKey = "7d5e74e7b112e34001dc87b79a2fc7c3"

const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const bg = document.querySelector(".bg-video")
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
const input = document.querySelector('.input');

// FAKE RAIN START
const canvas = document.getElementById("rainCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const rainDrops = [];
const rainCount = 500;

for (let i = 0; i < rainCount; i++) {
  rainDrops.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    length: Math.random() * 20 + 10,
    speed: Math.random() * 5 + 2
  });
}

function drawRain() {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "white";
  ctx.lineWidth = 1;
  ctx.lineCap = "round";

  for (let i = 0; i < rainDrops.length; i++) {
    let drop = rainDrops[i];

    ctx.beginPath();
    ctx.moveTo(drop.x, drop.y);
    ctx.lineTo(drop.x, drop.y + drop.length);
    ctx.stroke();

    drop.y += drop.speed;

    if (drop.y > canvas.height) {
      drop.y = -drop.length;
      drop.x = Math.random() * canvas.width;
    }
  }

  requestAnimationFrame(drawRain);
}

drawRain();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
// FAKE RAIN START

async function checkWheather(city) {
  if (!city || city.trim() === "") {
    document.querySelector('.error').style.display = "block";
    document.querySelector('.error p').innerText = "Please enter a city name";
    document.querySelector('.weather').style.display = "none";
    return;
  }

  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

  if (response.status == 404) {
    document.querySelector('.error').style.display = "block";
    console.log("hello");

    document.querySelector('.weather').style.display = "none";
  }
  else {
    let data = await response.json()
    document.querySelector('.city').innerHTML = data.name;
    document.querySelector('.temp').innerHTML = Math.round(data.main.temp) + "℃";
    document.querySelector('.humidity').innerHTML = data.main.humidity + "%";
    document.querySelector('.wind').innerHTML = data.wind.speed + " km/h";

    switch (data.weather[0].main) {
      case "Clouds":
        weatherIcon.src = "img/clouds.png";
        canvas.style.display = "none"
        bg.src = "./bg/Clouds.mp4"
        break;

      case "Clear":
        weatherIcon.src = "img/clear.png";
        canvas.style.display = "none"
        bg.src = "./bg/clear.mp4"
        break;

      case "Rain":
        weatherIcon.src = "img/rain.png";
        canvas.style.display = "none"
        bg.src = "./bg/rain.mp4"
        break;

      case "Drizzle":
        weatherIcon.src = "img/drizzle.png";
        canvas.style.display = "none"
        bg.src = "./bg/drizzle.mp4"
        break;

      case "Mist":
        weatherIcon.src = "img/mist.png";
        canvas.style.display = "none"
        bg.src = "./bg/mist.mp4"
        break;

      case "Snow":
        weatherIcon.src = "img/snow.png";
        canvas.style.display = "none"
        bg.src = "./bg/snow.mp4"
        break;

      default:
    }

    document.querySelector('.weather').style.display = "block";
    document.querySelector('.error').style.display = "none";
  }


}


searchBtn.addEventListener('click', () => {
  checkWheather(input.value);
})


input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    checkWheather(input.value)
  }
})