// THEME TOGGLE
 const toggle = document.getElementById("themeToggle");
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("light");

    // Change icon on toggle
    if(document.body.classList.contains("light")){
      toggle.textContent = "🌞";
    } else {
      toggle.textContent = "🌙";
    }
  });

  // Google Maps initialization
  function initMap() {
    const plantLocation = { lat: 8.9806, lng: 38.7578 }; // Addis Ababa

    const map = new google.maps.Map(document.getElementById("map"), {
      center: plantLocation,
      zoom: 12,
      mapTypeId: 'roadmap',
      zoomControl: true,
      streetViewControl: true,
      mapTypeControl: true,
    });

    new google.maps.Marker({
      position: plantLocation,
      map: map,
      title: "Ethiopian Plant Site",
    });
  }





