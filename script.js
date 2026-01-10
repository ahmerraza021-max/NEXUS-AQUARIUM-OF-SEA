
window.addEventListener('scroll', () => {
  const header = document.querySelector('.main-header');
  if(window.scrollY > 50){
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

const hamburger = document.getElementById("hamburger-icon");
const navMenu = document.getElementById("nav-menu");
const closeBtn = document.getElementById("close-menu");

hamburger.addEventListener("click", () => {
  navMenu.classList.add("active");
});

closeBtn.addEventListener("click", () => {
  navMenu.classList.remove("active");
});

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(e) {
  e.preventDefault();


  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name && email && subject && message) {
    formMessage.style.color = "green";
    formMessage.textContent = "Thank you! Your message has been sent.";
    contactForm.reset();
  } else {
    formMessage.style.color = "red";
    formMessage.textContent = "Please fill in all fields.";
  }
});
const bookingModal = document.getElementById("bookingModal");
const openBooking = document.getElementById("openBookingModal");
const closeBooking = document.getElementById("closeBooking");

openBooking.addEventListener("click", () => {
  bookingModal.classList.add("active");
});

closeBooking.addEventListener("click", () => {
  bookingModal.classList.remove("active");
});


const ticketType = document.getElementById("ticketType");
const quantity = document.getElementById("quantity");
const totalPrice = document.getElementById("totalPrice");

function updateTotal() {
  const price = ticketType.value;
  const qty = quantity.value;
  totalPrice.textContent = price && qty ? "$" + price * qty : "$0";
}

ticketType.addEventListener("change", updateTotal);
quantity.addEventListener("input", updateTotal);


document.getElementById("bookingForm").addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("bookingMessage").textContent =
    "✅ Booking Confirmed! Total " + totalPrice.textContent;
  document.getElementById("bookingMessage").style.color = "lightgreen";
});



(function () {
    'use strict'
    var forms = document.querySelectorAll('.needs-validation')
    Array.prototype.slice.call(forms).forEach(function (form) {
      form.addEventListener('submit', function (event) {
        if (!form.checkValidity()) {
          event.preventDefault()
          event.stopPropagation()
        } else {
          event.preventDefault();
          alert('Thank you for your feedback! 🌊');
          form.reset();
        }
        form.classList.add('was-validated')
      }, false)
    })
  })()