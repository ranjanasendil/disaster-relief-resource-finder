// ==========================
// Animated Statistics Counter
// ==========================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");

        const current = +counter.innerText;

        const increment = Math.ceil(target / 100);

        if(current < target){

            counter.innerText = current + increment;

            setTimeout(updateCounter,20);

        }else{

            counter.innerText = target;

        }

    };

    updateCounter();

});
// ==========================
// News Popup
// ==========================

const modal = document.getElementById("newsModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const closeBtn = document.querySelector(".close");

const newsButtons = document.querySelectorAll(".news-btn");

const newsData = [
    {
        title: "🌊 Flood Alert",
        text: "Heavy rainfall is expected in Chennai over the next 48 hours. Residents should avoid low-lying areas and follow official weather warnings."
    },
    {
        title: "🌪 Cyclone Warning",
        text: "Strong winds are expected along the coastal districts. Stay indoors, charge your mobile devices, and keep emergency supplies ready."
    },
    {
        title: "🔥 Fire Alert",
        text: "High temperatures have increased the risk of forest fires. Avoid burning dry vegetation and report any fire immediately."
    }
];

newsButtons.forEach((button, index) => {

    button.addEventListener("click", () => {

        modalTitle.innerText = newsData[index].title;

        modalText.innerText = newsData[index].text;

        modal.style.display = "flex";

    });

});

closeBtn.addEventListener("click", () => {

    modal.style.display = "none";

});

window.addEventListener("click", (event) => {

    if(event.target === modal){

        modal.style.display = "none";

    }

});
// ==========================
// Volunteer Registration Form
// ==========================

const volunteerForm = document.getElementById("volunteerForm");

const successMessage = document.getElementById("successMessage");

volunteerForm.addEventListener("submit", function(event){

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const city = document.getElementById("volunteerCity").value;
    const availability = document.getElementById("availability").value;

    successMessage.innerHTML = `
        ✅ Thank you <strong>${name}</strong> for registering as a volunteer!<br>
        📍 City: ${city}<br>
        📅 Availability: ${availability}
    `;

    volunteerForm.reset();

});
// ==========================
// Dark Mode
// ==========================

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        themeToggle.innerHTML = "☀️ Light Mode";

    }else{

        themeToggle.innerHTML = "🌙 Dark Mode";

    }

});
// ==========================
// Back To Top Button
// ==========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function(){

    if(window.scrollY > 300){

        topBtn.style.display = "block";

    }else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
// ==========================
// Scroll Reveal Animation
// ==========================

const hiddenElements = document.querySelectorAll(
    ".stats, .disasters, .resources, .contacts, .safety, .news, .volunteer"
);

hiddenElements.forEach(function(element){
    element.classList.add("hidden");
});

const observer = new IntersectionObserver(function(entries){

    entries.forEach(function(entry){

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

hiddenElements.forEach(function(element){

    observer.observe(element);

});
// ==========================
// Weather
// ==========================
async function getWeather(){

    const city = document.getElementById("weatherCity").value;

    const result = document.getElementById("weatherResult");

    if(city === ""){

        result.innerHTML = "⚠️ Please enter a city.";

        return;

    }

    const apiKey = "8bc4f080bf4e73325173fc399bfffb17";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);

        const data = await response.json();

        if(data.cod != 200){

            result.innerHTML = "❌ City not found.";

            return;

        }

        result.innerHTML = `
            <h3>${data.name}</h3>
            <p>🌤 Weather: ${data.weather[0].main}</p>
            <p>🌡 Temperature: ${data.main.temp} °C</p>
            <p>💧 Humidity: ${data.main.humidity}%</p>
            <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
        `;

    }catch(error){

        result.innerHTML = "⚠️ Unable to fetch weather data.";

    }

}
function showDisasterInfo(type) {

    let title = document.getElementById("disasterModalTitle");
    let text = document.getElementById("disasterModalText");
    let modal = document.getElementById("disasterModal");

    if (type === "flood") {

        title.innerHTML = "🌊 Flood Safety";

        text.innerHTML = `
            <strong>Before a flood:</strong><br>
            Keep emergency supplies ready and follow official warnings.<br><br>

            <strong>During a flood:</strong><br>
            Move to higher ground and avoid walking or driving through floodwater.<br><br>

            <strong>Emergency:</strong><br>
            Contact emergency services if you need immediate assistance.
        `;

    }

    else if (type === "fire") {

        title.innerHTML = "🔥 Fire Safety";

        text.innerHTML = `
            <strong>Before a fire:</strong><br>
            Know your emergency exits and keep fire safety equipment accessible.<br><br>

            <strong>During a fire:</strong><br>
            Leave the building safely and avoid using elevators.<br><br>

            <strong>Emergency:</strong><br>
            Call the appropriate emergency service.
        `;

    }

    else if (type === "cyclone") {

        title.innerHTML = "🌪️ Cyclone Safety";

        text.innerHTML = `
            <strong>Before a cyclone:</strong><br>
            Monitor official weather alerts and prepare emergency supplies.<br><br>

            <strong>During a cyclone:</strong><br>
            Stay indoors and away from windows.<br><br>

            <strong>After a cyclone:</strong><br>
            Follow official instructions before leaving your shelter.
        `;

    }

    else if (type === "earthquake") {

        title.innerHTML = "🌍 Earthquake Safety";

        text.innerHTML = `
            <strong>During an earthquake:</strong><br>
            Drop, cover and hold on until the shaking stops.<br><br>

            <strong>Stay away:</strong><br>
            Keep away from windows and objects that could fall.<br><br>

            <strong>After an earthquake:</strong><br>
            Follow official emergency instructions and check for hazards.
        `;

    }

    modal.style.display = "flex";
}


function closeDisasterInfo() {

    document.getElementById("disasterModal").style.display = "none";

}
function showStatInfo(type) {

    let title = document.getElementById("disasterModalTitle");
    let text = document.getElementById("disasterModalText");
    let modal = document.getElementById("disasterModal");

    if (type === "alerts") {

        title.innerHTML = "🚨 Active Emergency Alerts";

        text.innerHTML = `
            <strong>12 Active Alerts</strong><br><br>
            Emergency alerts are currently being monitored.
            Stay updated through official government and disaster
            management authorities.
        `;

    }

    else if (type === "hospitals") {

        title.innerHTML = "🏥 Emergency Hospitals";

        text.innerHTML = `
            <strong>148 Hospitals</strong><br><br>
            Hospitals and medical facilities can provide
            emergency medical assistance during disasters.
        `;

    }

    else if (type === "shelters") {

        title.innerHTML = "🏠 Emergency Shelters";

        text.innerHTML = `
            <strong>64 Shelters</strong><br><br>
            Emergency shelters provide temporary safe locations
            for people affected by disasters.
        `;

    }

    else if (type === "rescue") {

        title.innerHTML = "🚑 Rescue Teams";

        text.innerHTML = `
            <strong>220 Rescue Teams</strong><br><br>
            Rescue teams assist with evacuation, emergency
            response and disaster recovery operations.
        `;

    }

    modal.style.display = "flex";
}
// ==========================
// Emergency Resource Map
// ==========================

let map;
async function showMap(city) {

    const mapContainer = document.getElementById("map");

    if (!mapContainer) {
        console.log("Map container not found.");
        return;
    }

    try {

        const response = await fetch(
            "https://nominatim.openstreetmap.org/search?format=json&limit=1&q=" +
            encodeURIComponent(city)
        );

        if (!response.ok) {
            throw new Error("Location service unavailable");
        }

        const data = await response.json();

        if (!data || data.length === 0) {

            mapContainer.innerHTML = `
                <p style="padding:20px;">
                    📍 Location not found. Try another city.
                </p>
            `;

            return;
        }

        const latitude = parseFloat(data[0].lat);
        const longitude = parseFloat(data[0].lon);

        if (map) {
            map.remove();
        }

        map = L.map("map").setView(
            [latitude, longitude],
            12
        );

        L.tileLayer(
            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                attribution:
                "&copy; OpenStreetMap contributors"
            }
        ).addTo(map);

        L.marker([latitude, longitude])
            .addTo(map)
            .bindPopup(
                `<strong>📍 ${city}</strong><br>
                 Emergency Resource Area`
            )
            .openPopup();

        console.log(
            "Map loaded:",
            city,
            latitude,
            longitude
        );

    } catch (error) {

        console.error("Map error:", error);

        mapContainer.innerHTML = `
            <div style="
                padding:20px;
                background:#fff3cd;
                border-radius:10px;
                text-align:center;
            ">
                ⚠️ Unable to load map location.
                <br>
                Please try again.
            </div>
        `;
    }
}
// ==========================
// Get User Location
// ==========================

function getMyLocation(){

    const cityInput = document.getElementById("city");

    if(!navigator.geolocation){

        alert("Geolocation is not supported by your browser.");

        return;

    }

    navigator.geolocation.getCurrentPosition(

        function(position){

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            cityInput.value =
                "Location detected";

            if(map){

                map.remove();

            }

            map = L.map("map").setView(
                [latitude, longitude],
                13
            );

            L.tileLayer(
                "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
                {
                    attribution:
                    '&copy; OpenStreetMap contributors'
                }
            ).addTo(map);

            L.marker([latitude, longitude])
                .addTo(map)
                .bindPopup(
                    "<strong>📍 Your Location</strong>"
                )
                .openPopup();
                findNearbyHospitals(latitude, longitude);

        },

        function(error){

            if(error.code === 1){

                alert(
                    "Location permission was denied. Please allow location access."
                );

            }

            else{

                alert(
                    "Unable to detect your location."
                );

            }

        }

    );

}
// ==========================
// Find Nearby Hospitals
// ==========================

async function findNearbyHospitals(latitude, longitude) {

    const query = `
        [out:json];
        (
            node["amenity"="hospital"]
                (around:5000,${latitude},${longitude});

            way["amenity"="hospital"]
                (around:5000,${latitude},${longitude});

            relation["amenity"="hospital"]
                (around:5000,${latitude},${longitude});
        );
        out center;
    `;

    try {

        const response = await fetch(
            "https://overpass-api.de/api/interpreter",
            {
                method: "POST",
                body: query
            }
        );

        const data = await response.json();

        if (!data.elements.length) {

            alert("No nearby hospitals were found.");

            return;

        }

        data.elements.forEach(function(place) {

            let lat = place.lat;
            let lon = place.lon;

            if (place.center) {

                lat = place.center.lat;
                lon = place.center.lon;

            }

            let name =
                place.tags?.name || "Hospital";

            L.marker([lat, lon])
                .addTo(map)
                .bindPopup(
                    `<strong>🏥 ${name}</strong><br>
                     Nearby hospital`
                );

        });

    }

    catch(error) {

        console.error(
            "Hospital search error:",
            error
        );

    }

} 
async function findNearbyHospitals(latitude, longitude) {

    const query = `
        [out:json][timeout:10];
        node["amenity"="hospital"]
        (around:5000,${latitude},${longitude});
        out;
    `;

    try {

        const response = await fetch(
            "https://overpass-api.de/api/interpreter",
            {
                method: "POST",
                body: query
            }
        );

        if (!response.ok) {
            throw new Error("Hospital service unavailable");
        }

        const data = await response.json();

        if (!data.elements || data.elements.length === 0) {

            console.log("No hospitals found nearby.");
            return;

        }

        data.elements.forEach(function(place) {

            const lat = place.lat;
            const lon = place.lon;

            const name =
                place.tags && place.tags.name
                    ? place.tags.name
                    : "Hospital";

            L.marker([lat, lon])
                .addTo(map)
                .bindPopup(`
                    <strong>🏥 ${name}</strong><br>
                    Nearby hospital
                `);

        });

        console.log(
            data.elements.length +
            " hospitals found."
        );

    } catch (error) {

        console.log(
            "Could not load nearby hospitals:",
            error
        );

    }
}
function showAlertDetails() {

    alert(
        "🚨 Emergency Information\n\n" +
        "Please stay calm and follow instructions from local authorities.\n\n" +
        "Emergency Numbers:\n" +
        "Police: 100\n" +
        "Fire & Rescue: 101\n" +
        "Ambulance: 108"
    );

}
function showNews(type) {

    if (type === "Flood Alert") {

        alert(
            "🌊 Flood Alert\n\n" +
            "Heavy rainfall may cause flooding in some areas.\n\n" +
            "Stay alert and follow instructions from local authorities."
        );

    }

    else if (type === "Cyclone Warning") {

        alert(
            "🌪️ Cyclone Warning\n\n" +
            "Strong winds may affect coastal areas.\n\n" +
            "Follow official advisories and stay in a safe location."
        );

    }

    else if (type === "Fire Alert") {

        alert(
            "🔥 Fire Alert\n\n" +
            "High temperatures can increase fire risk.\n\n" +
            "Avoid unsafe burning and report fires to emergency services."
        );

    }

}
// Volunteer Registration
function showVolunteerSuccess() {

    const name = document.getElementById("name").value;
    const successMessage = document.getElementById("successMessage");

    if (name.trim() === "") {
        alert("Please enter your full name.");
        return;
    }

    successMessage.innerHTML =
        "✅ Thank you, " + name +
        "! Your volunteer registration has been submitted successfully.";

    successMessage.style.color = "green";

    document.getElementById("volunteerForm").reset();
}
// ==========================
// Resource Finder
// ==========================

function searchResources() {

    const city = document.getElementById("city").value.trim();
    const disaster = document.getElementById("disaster").value;
    const results = document.getElementById("results");

    // Check city
    if (city === "") {

        results.innerHTML = `
            <div class="result-card">
                <h3>⚠️ Enter a City</h3>
                <p>Please enter your city to find emergency resources.</p>
            </div>
        `;

        return;
    }

    // Check disaster
    if (disaster === "Select Disaster") {

        results.innerHTML = `
            <div class="result-card">
                <h3>⚠️ Select a Disaster</h3>
                <p>Please select a disaster type.</p>
            </div>
        `;

        return;
    }

    let resources = "";

    // FLOOD
    if (disaster === "Flood") {

        resources = `
            <div class="resource-item">
                🏠 <strong>Emergency Shelters</strong>
                <p>Safe shelters available in ${city}.</p>
            </div>

            <div class="resource-item">
                🚑 <strong>Flood Rescue Teams</strong>
                <p>Rescue and evacuation assistance.</p>
                <strong>Emergency: 112</strong>
            </div>

            <div class="resource-item">
                🍱 <strong>Food Relief Centers</strong>
                <p>Food and essential supplies for affected communities.</p>
            </div>
        `;

    }

    // FIRE
    else if (disaster === "Fire") {

        resources = `
            <div class="resource-item">
                🚒 <strong>Fire & Rescue</strong>
                <p>Contact emergency fire and rescue services.</p>
                <strong>Emergency: 101</strong>
            </div>

            <div class="resource-item">
                🏥 <strong>Nearby Hospitals</strong>
                <p>Seek medical assistance if required.</p>
            </div>

            <div class="resource-item">
                🏠 <strong>Safe Evacuation Areas</strong>
                <p>Move away from the affected area.</p>
            </div>
        `;

    }

    // CYCLONE
    else if (disaster === "Cyclone") {

        resources = `
            <div class="resource-item">
                🏠 <strong>Cyclone Shelters</strong>
                <p>Find a safe shelter in ${city}.</p>
            </div>

            <div class="resource-item">
                🚑 <strong>Rescue Teams</strong>
                <p>Emergency rescue and evacuation support.</p>
                <strong>Emergency: 112</strong>
            </div>

            <div class="resource-item">
                🍱 <strong>Relief Centers</strong>
                <p>Food, water and essential supplies.</p>
            </div>
        `;

    }

    // EARTHQUAKE
    else if (disaster === "Earthquake") {

        resources = `
            <div class="resource-item">
                🏥 <strong>Hospitals</strong>
                <p>Emergency medical assistance in ${city}.</p>
            </div>

            <div class="resource-item">
                🚑 <strong>Rescue Teams</strong>
                <p>Search, rescue and emergency assistance.</p>
                <strong>Emergency: 112</strong>
            </div>

            <div class="resource-item">
                🏠 <strong>Emergency Shelters</strong>
                <p>Safe temporary accommodation for affected people.</p>
            </div>
        `;

    }

    // SHOW RESULTS
    results.innerHTML = `
    <div class="result-card">

        <h3>📍 Emergency Resources in ${city}</h3>

        <p>
            Disaster Type:
            <strong>${disaster}</strong>
        </p>

        <div class="resource-list">
            ${resources}
        </div>

        <div class="resource-actions">

            <button onclick="findHospitalsForCity('${city}')">
                🏥 Find Hospitals
            </button>

            <button onclick="showMap('${city}')">
                🗺️ Show Location
            </button>

            <a href="tel:112" class="emergency-call">
                📞 Call Emergency 112
            </a>

        </div>

    </div>
`;
    // Show city on map
    showMap(city);
}
// ==========================
// Resource Finder Actions
// ==========================

async function findHospitalsForCity(city) {

    try {

        const response = await fetch(
            "https://nominatim.openstreetmap.org/search?format=json&limit=1&q=" +
            encodeURIComponent(city)
        );

        const data = await response.json();

        if (!data || data.length === 0) {

            alert("City location could not be found.");
            return;

        }

        const latitude = parseFloat(data[0].lat);
        const longitude = parseFloat(data[0].lon);

        if (map) {
            map.remove();
        }

        map = L.map("map").setView(
            [latitude, longitude],
            13
        );

        L.tileLayer(
            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                attribution: "&copy; OpenStreetMap contributors"
            }
        ).addTo(map);

        L.marker([latitude, longitude])
            .addTo(map)
            .bindPopup(
                `<strong>📍 ${city}</strong><br>Emergency Resource Area`
            )
            .openPopup();

        findNearbyHospitals(latitude, longitude);

        document.getElementById("map").scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {

        console.error("Hospital search error:", error);

        alert("Unable to find hospitals right now.");
    }
}