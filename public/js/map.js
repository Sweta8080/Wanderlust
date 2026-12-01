console.log("MAP JS LOADED");

const map = L.map("map").setView([20.5937, 78.9629], 5);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);


// Listing ki location
const listingLoc = listingLocation;
const listingCtry = listingCountry;

const searchLocation = `${listingLoc}, ${listingCtry}`;

fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchLocation)}`)
    .then(res => res.json())
    .then(data => {

        if (data.length === 0) {
            console.log("Location not found");
            return;
        }

        const latitude = data[0].lat;
        const longitude = data[0].lon;

        console.log("Latitude:", latitude);
        console.log("Longitude:", longitude);

        map.setView([latitude, longitude], 13);

        L.marker([latitude, longitude])
            .addTo(map)
           .bindPopup(`<b>${listingLoc}</b>`)
            .openPopup();
    })
    .catch(err => {
        console.log("Geocoding error:", err);
    });