
document.addEventListener("DOMContentLoaded", () => {
  // Prevent duplicate initialization
  const existingMap = L.DomUtil.get('map');
  if (existingMap && existingMap._leaflet_id) {
    existingMap._leaflet_id = null;
  }

  if (!window.mapInstance) {
    const coords = window.listingCoordinates;
    const zoom = 13;

    if (coords) {
      const lat = coords[1];
      const lon = coords[0];

      window.mapInstance = L.map('map').setView([lat, lon], zoom);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "© OpenStreetMap contributors",
      }).addTo(window.mapInstance);

      const customIcon = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      });

      L.marker([lat, lon], { icon: customIcon })
        .addTo(window.mapInstance)
        .bindPopup(`<b>${window.popupText}</b>`)
        .openPopup();

    } else {
      window.mapInstance = L.map("map").setView([20, 0], 2);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "© OpenStreetMap contributors",
      }).addTo(window.mapInstance);

      L.popup()
        .setLatLng([20, 0])
        .setContent("No location data available for this listing.")
        .openOn(window.mapInstance);
    }
  }
});







