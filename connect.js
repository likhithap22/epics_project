document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("status").innerHTML = "Sending...";

  setTimeout(() => {
    document.getElementById("status").innerHTML = "✔ Message Sent Successfully! We will contact you soon.";
    document.getElementById("contactForm").reset();
  }, 1000);
});
