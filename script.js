const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Toggle navigation");
    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Toggle navigation");
      menuToggle.textContent = "☰";
    });
  });
}

const yearElement = document.querySelector("#year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

const admissionForm = document.querySelector("#admissionForm");
const feedback = document.querySelector("#formFeedback");

if (admissionForm && feedback) {
  admissionForm.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.className = "form-feedback";

    if (!admissionForm.checkValidity()) {
      feedback.textContent = "Please enter a valid name, email address and programme.";
      feedback.classList.add("error");
      admissionForm.reportValidity();
      return;
    }

    const fullName = document.querySelector("#fullName").value.trim();
    feedback.textContent = `Thank you, ${fullName}! Your demo enquiry is valid. No information was sent or stored.`;
    feedback.classList.add("success");
    admissionForm.reset();
  });
}
