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

// Desktop/Laptop-e Call button click korle number copy hoye alert dekhabe, Mobile-e direct call lagbe
document.querySelectorAll('a[href^="tel:"]').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if (!isMobile) {
      e.preventDefault();
      const phoneNumber = this.getAttribute('href').replace('tel:', '');
      navigator.clipboard.writeText(phoneNumber);
      alert("Phone number copied: " + phoneNumber + "\nCall from your mobile phone.");
    }
  });
});