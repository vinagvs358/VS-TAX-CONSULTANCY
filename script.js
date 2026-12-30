// IMPORTANT: Replace this with your WhatsApp number, including country code.
 // Example for India: 919876543210 (no +, spaces or dashes)
const WHATSAPP_NUMBER = "917907686149";

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

function openWhatsApp(message) {
  if (WHATSAPP_NUMBER.includes("X")) {
    alert("Please add your WhatsApp number in script.js before using this feature.");
    return;
  }
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

document.getElementById("whatsappFloat").addEventListener("click", event => {
  event.preventDefault();
  openWhatsApp("Hello VS TAX CONSULTANCY, I would like to enquire about your services.");
});

document.getElementById("enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    "Hello VS TAX CONSULTANCY,",
    "",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Service: ${data.get("service")}`,
    `Message: ${data.get("message") || "Not provided"}`
  ].join("\n");
  openWhatsApp(message);
});
