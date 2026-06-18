const weatherForm = document.querySelector(".weatherForm");
const cityInput= document.querySelector(".cityInput");
const card= document.querySelector(".card");
const apiKey = "a3fa3ffaaf48b23c7514d55f73311e36";

weatherForm.addEventListener("submit", async event =>{
    event.preventDefault();
    const city = cityInput.value.trim();

    if (city){
        try{
            const weatherData = await getWeatherData(city);
            displayWeatherInfo (weatherData);

        }
        catch(error){
            console.error (error);
            displayError (error.message);
        }
    }
    else{
        displayError("Por favor, Digite sua cidade");
    }

});

async function getWeatherData(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`;
    const response = await fetch (apiUrl);
    console.log(response);

    if (!response.ok){
        throw new Error ("Não pudemos acessar o clima da cidade solicitada");
    }
    return await response.json();
    
}

function displayWeatherInfo(data){
    const {name: city, 
        main: {temp, humidity}, 
        weather: [{description, id}]} = data;
    console.log(data);

    card.textContent = "";
    card.style.display = "flex";

    const cityDisplay = document.createElement("h1");
    const tempDisplay = document.createElement("p");
    const humidityDisplay = document.createElement("p");
    const descDisplay = document.createElement("p");
    const emojiDisplay = document.createElement("p");

    cityDisplay.textContent = city;
    tempDisplay.textContent = `${temp}°C`; 
    humidityDisplay.textContent = `Umidade: ${humidity} %`; 
    descDisplay.textContent = description; 
    emojiDisplay.textContent = getWeatherEmoji(id); 

    cityDisplay.classList.add("cityDisplay");
    tempDisplay.classList.add("tempDisplay");
    humidityDisplay.classList.add("humidityDisplay");
    descDisplay.classList.add("descDisplay");
    emojiDisplay.classList.add("emojiDisplay");


    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidityDisplay);
    card.appendChild(descDisplay);
    card.appendChild(emojiDisplay);

}

function getWeatherEmoji(weatherId){
    switch(true){
        case (weatherId >= 200 && weatherId < 300): return "🌩️";
        case (weatherId >= 300 && weatherId < 400): return "🌦️";
        case (weatherId >= 400 && weatherId < 500): return "🌧️";
        case (weatherId >= 500 && weatherId < 600): return "🌧️";
        case (weatherId >= 600 && weatherId < 700): return "❄️";
        case (weatherId >= 700 && weatherId < 800): return "🌫️";
        case (weatherId === 800): return "🌞";
        case (weatherId >= 801 && weatherId < 810): return "⛅";
        default:
            return "⁉️";
    }
    
}

function displayError(message){
    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("errorDisplay");

    card.textContent = "";
    card.style.display= "flex";
    card.appendChild(errorDisplay);
}