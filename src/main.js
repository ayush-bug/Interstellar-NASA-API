const rocket = `${import.meta.env.BASE_URL}rocket.svg`;
const API_KEY = import.meta.env.VITE_NASA_API_KEY;

document.querySelector("#app").innerHTML = "<p>loading...</p>";

fetch(`https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`)
.then(response => response.json())
.then(data => {
let media;

if (data.media_type === "image") {
media = `<img src="${data.url}" />`;
} else {
media = `<video src="${data.url}" controls></video>`;
}

document.querySelector("#app").innerHTML = `

<main>
    <header> <span>INTERSTELLAR</span> </header>
</main>
<br>
<br>
<section class="card-container">
    <div class="adpo">
        <h3 class="title">${data.title}</h3>
        <div class="section"></div>
        <br>
        <div class="image">
            ${media}
        </div>

        <button id="button-exp">explanation</button>
        <br>

    </div>
    <div class="explanation" style="display:none;">
        <button id="close"> X </button>
        <p>${data.explanation}</p>

    </div>








    <div class="adpo">
        <h3 class="title">Image Gallery</h3>
        <div class="section"></div>
        <br>
        <input class="search" type="text" id="search" placeholder="Search (Mars, Moon, Galaxy...)">
        <br>
        <button id="searchBtn">Search</button>
        <img src="${rocket}" width="40%; margin-left=" 10px"">
    </div>
    <div id="gallery-dialog" class="dialog">

        <div class="dialog-content">

            <div class="dialog-header">
                <h2>NASA Image Gallery</h2>
                <button id="close-gallery">✖</button>
            </div>



            <div id="gallery"></div>

        </div>

    </div>




    <div class="adpo">
        <h3 class="title">ISS Live Tracker</h3>
        <div class="section"></div>



        <div id="iss-data">
            Loading ISS location...
        </div>



    </div>







</section>

  <div class="footer">
  <h1>Made with Love By <span> AYUSH KUSHWAHA.</span></h1>
   </div>
`;

document.querySelector("#button-exp").addEventListener("click", function () {
document.querySelector(".explanation").style.display = "block";
});
document.querySelector("#close").addEventListener("click", function () {
document.querySelector(".explanation").style.display = "none";
})





















document.getElementById("close-gallery").addEventListener("click", function () {

document.getElementById("gallery-dialog").style.display = "none";

});




// image gallery code



document.getElementById("searchBtn").addEventListener("click", function () {
document.getElementById("gallery-dialog").style.display = "flex";

const query = document.getElementById("search").value;

fetch(`https://images-api.nasa.gov/search?q=${query}&media_type=image`)
.then(response => response.json())
.then(data => {

const gallery = document.getElementById("gallery");

gallery.innerHTML = "";

for (let i = 0; i < 12 && i < data.collection.items.length; i++) { const item=data.collection.items[i];
    gallery.innerHTML +=` <div class="image-card">

    <img src="${item.links[0].href}">

    <h3>${item.data[0].title}</h3>

    </div>
    `;
    }

    });

    });











    // iss live location code

    function getISSLocation() {

    fetch("https://api.wheretheiss.at/v1/satellites/25544")

    .then(response => response.json())

    .then(data => {

    document.getElementById("iss-data").innerHTML = `

    <p class="iss"><strong>Latitude:</strong> ${data.latitude.toFixed(2)}°</p>

    <p class="iss"><strong>Longitude:</strong> ${data.longitude.toFixed(2)}°</p>

    <p class="iss"><strong>Altitude:</strong> ${data.altitude.toFixed(2)} km</p>

    <p class="iss"><strong>Velocity:</strong> ${Math.round(data.velocity)} km/h</p>

    <p class="iss"><strong>Visibility:</strong> ${data.visibility}</p>

    <p class="iss"><strong>Timestamp:</strong> ${new Date(data.timestamp * 1000).toLocaleTimeString()}</p>

    `;

    })

    .catch(err => {

    document.getElementById("iss-data").innerHTML =
    "Unable to load NASA DATA.";

    console.log(err);

    });

    }

    getISSLocation();

    setInterval(getISSLocation, 1000);















    })
    .catch(err => {
    document.querySelector("#app").innerHTML = `<p>Error: ${err.message}</p>`;
    });
