document.documentElement.classList.add("js-ready");

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section[id]");
const revealElements = document.querySelectorAll(".reveal");
const clickableButtons = document.querySelectorAll(".click-bounce");
const contactForm = document.querySelector(".contact-form");
const formMessage = document.querySelector(".form-message");
const copyUpiButton = document.querySelector(".copy-upi");
const upiId = document.querySelector("#upiId");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("open");
    navLinks.classList.toggle("open");
  });
}

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle?.classList.remove("open");
    navLinks?.classList.remove("open");
  });
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.18 }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navItems.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((section) => navObserver.observe(section));
}

clickableButtons.forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.remove("clicked");
    window.requestAnimationFrame(() => {
      button.classList.add("clicked");
    });
  });

  button.addEventListener("animationend", () => {
    button.classList.remove("clicked");
  });
});

if (copyUpiButton && upiId) {
  copyUpiButton.addEventListener("click", async () => {
    const paymentId = upiId.textContent.trim();

    try {
      await navigator.clipboard.writeText(paymentId);
      copyUpiButton.textContent = "Copied";
      copyUpiButton.classList.add("copied");
    } catch {
      copyUpiButton.textContent = paymentId;
    }

    setTimeout(() => {
      copyUpiButton.textContent = "Copy UPI";
      copyUpiButton.classList.remove("copied");
    }, 1800);
  });
}

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const service = document.querySelector("#service").value;
    const budget = document.querySelector("#budget").value;
    const timeline = document.querySelector("#timeline").value;
    const googleAccount = document.querySelector("#googleAccount").value.trim();
    const message = document.querySelector("#message").value.trim();

    const subject = encodeURIComponent(`Website request from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService needed: ${service}\nBudget / payment option: ${budget}\nTimeline: ${timeline}\nProject Google account email: ${googleAccount || "Not provided"}\nPassword sharing: Not required and should not be shared\nUPI ID noted: 8082029582@fam\n\nProject details:\n${message}`
    );

    window.location.href = `mailto:yasirlone831@gmail.com?subject=${subject}&body=${body}`;
    formMessage.textContent = "Opening your email app with the message ready for Yasir.";
    contactForm.reset();
  });
}
