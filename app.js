// Replace this number with the official R K Tiles & Granite WhatsApp number, including country code.
const WHATSAPP_NUMBER = "919553182860";
function sendForm(form, heading) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(form);
    const lines = [heading, ...Array.from(data.entries()).map(([k,v]) => `${k}: ${v}`)];
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    if (WHATSAPP_NUMBER.includes("X")) {
      document.getElementById("status").textContent = "Please add your WhatsApp number in app.js before using the form.";
      return;
    }
    window.open(url, "_blank");
  });
}
sendForm(document.getElementById("booking"), "New service booking");
sendForm(document.getElementById("worker"), "New worker registration");
sendForm(document.getElementById("worker"), "New worker registration");
