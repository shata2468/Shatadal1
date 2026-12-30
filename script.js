// Past date disable kora
const dateInput = document.getElementById("bookingDate");
const today = new Date().toISOString().split("T")[0];
dateInput.setAttribute("min", today);

// Form submit -> Direct WhatsApp Appointment Message
document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("visitorName").value;
  const phone = document.getElementById("visitorPhone").value;
  const date = document.getElementById("bookingDate").value;
  const mode = document.getElementById("bookingMode").value;
  const slot = document.getElementById("bookingSlot").value;
  const topic = document.getElementById("bookingTopic").value;

  // Ekhane 9876543210-er jaygay tomar asol 10-digit WhatsApp number bosiye dio
  const myWhatsAppNumber = "919647720547";

  const message = `Hello Shatadal, I want to book an appointment.%0A%0A` +
                  `*Name:* ${name}%0A` +
                  `*Phone:* ${phone}%0A` +
                  `*Date:* ${date}%0A` +
                  `*Call Mode:* ${mode}%0A` +
                  `*Time Slot:* ${slot}%0A` +
                  `*Topic:* ${topic}`;

  const whatsappURL = `https://wa.me/${myWhatsAppNumber}?text=${message}`;
  window.open(whatsappURL, "_blank");
});