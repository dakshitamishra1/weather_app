// http://api.weatherapi.com/v1/current.json?key=4ee352967a6a46ea804113957250510&q=Meerut&aqi=no

const apiKey = "4ee352967a6a46ea804113957250510";
const apiUrl = "https://api.weatherapi.com/v1/current.json";

const searchForm = document.querySelector(".search-box");
const cityInput = document.getElementById("cityInput");

// Elements to update
const tempEl = document.querySelector(".temp p");
const locationEl = document.querySelector(".time_location p:first-child");
const timeEl = document.querySelector(".time_location p:last-child");
const conditionImg = document.querySelector(".condition img");
const conditionText = document.querySelector(".condition p:last-child");

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return;
  displayWeather(city);
});

document.getElementById("searchBtn").addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (!city) return;
  displayWeather(city);
});

function getBackgroundColor(condition) {
  const cond = condition.toLowerCase();
  if (cond.includes("sunny") || cond.includes("clear")) {
    return "linear-gradient(to bottom right, #ffe259, #ffa751)";
  }
  if (cond.includes("cloud")) {
    return "linear-gradient(to bottom right, #bdc3c7, #2c3e50)";
  }
  if (cond.includes("rain")) {
    return "linear-gradient(to bottom right, #4e54c8, #8f94fb)";
  }
  if (cond.includes("snow")) {
    return "linear-gradient(to bottom right, #e0eafc, #cfdef3)";
  }
  if (cond.includes("mist") || cond.includes("fog")) {
    return "linear-gradient(to bottom right, #757f9a, #d7dde8)";
  }
  // Default
  return "linear-gradient(to bottom right, #4facfe, #00f2fe)";
}

function displayWeather(city) {
  fetch(`${apiUrl}?key=${apiKey}&q=${encodeURIComponent(city)}&aqi=no`)
    .then(res => res.json())
    .then(data => {
      if (data.error) {
        tempEl.textContent = "Temperature : N/A";
        locationEl.textContent = "City not found";
        timeEl.textContent = "";
        conditionImg.src = "";
        conditionText.textContent = "";
        document.body.style.background = getBackgroundColor("");
        return;
      }

      tempEl.textContent = `Temperature : ${data.current.temp_c}°C`;
      locationEl.textContent = data.location.name;
      const date = new Date(data.location.localtime);
      const day = date.toLocaleDateString(undefined, { weekday: 'long' });
      timeEl.textContent = `${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - ${day} ${date.getFullYear()}-${date.getMonth()+1}-${date.getDate()}`;
      conditionImg.src = `https:${data.current.condition.icon}`;
      conditionImg.alt = data.current.condition.text;
      conditionText.textContent = data.current.condition.text;

      // Change background color based on condition
      document.body.style.background = getBackgroundColor(data.current.condition.text);
    })
    .catch(() => {
      tempEl.textContent = "Temperature : N/A";
      locationEl.textContent = "Error fetching data";
      timeEl.textContent = "";
      conditionImg.src = "";
      conditionText.textContent = "";
      document.body.style.background = getBackgroundColor("");
    });
}