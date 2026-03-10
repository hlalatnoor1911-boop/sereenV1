alert("مرحبا بك في موقع Loving Home");
let currentZoom = 100;

function zoomIn() {
  currentZoom += 10;
  document.body.style.zoom = currentZoom + "%";
}

function zoomOut() {
  if (currentZoom > 70) {
    currentZoom -= 10;
    document.body.style.zoom = currentZoom + "%";
  }
}

function toggleContrast() {
  document.body.classList.toggle("high-contrast");
}

function toggleLanguage() {
  const title = document.getElementById("main-title");
  const text = document.getElementById("main-text");
  const about = document.getElementById("about-text");
  const isArabic = document.documentElement.lang === "ar";

  if (isArabic) {
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";

    if (title) title.textContent = "Welcome to Loving Home";
    if (text) text.textContent = "This is a simple website for pet care services.";
    if (about) about.textContent = "Loving Home is a simple place that cares for pets and provides comfort and care.";
  } else {
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";

    if (title) title.textContent = "مرحبا بكم في Loving Home";
    if (text) text.textContent = "هذا موقع بسيط للتعريف بخدمات رعاية الحيوانات الأليفة.";
    if (about) about.textContent = "Loving Home هو مكان بسيط يهتم بالحيوانات الأليفة ويوفر لها الراحة والرعاية.";
  }
}