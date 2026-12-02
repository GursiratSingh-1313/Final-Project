const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuToggle && navigation) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const revealItems = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 3, 2) * 70}ms`;
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

const testToggle = document.querySelector(".test-toggle");
const testPopup = document.querySelector("#psychometric-test-popup");
const testClose = document.querySelector(".test-close");

if (testToggle && testPopup && testClose) {
  const setTestPopupOpen = (isOpen) => {
    testToggle.setAttribute("aria-expanded", String(isOpen));
    testToggle.setAttribute("aria-label", isOpen ? "Close psychometric test" : "Open psychometric test");
    testPopup.hidden = !isOpen;
  };

  testToggle.addEventListener("click", () => {
    setTestPopupOpen(testToggle.getAttribute("aria-expanded") !== "true");
  });

  testClose.addEventListener("click", () => {
    setTestPopupOpen(false);
    testToggle.focus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && testToggle.getAttribute("aria-expanded") === "true") {
      setTestPopupOpen(false);
      testToggle.focus();
    }
  });
}

const contactToggle = document.querySelector(".contact-toggle");
const contactPopup = document.querySelector("#contact-popup");
const contactClose = document.querySelector(".contact-close");

if (contactToggle && contactPopup && contactClose) {
  const setContactPopupOpen = (isOpen) => {
    contactToggle.setAttribute("aria-expanded", String(isOpen));
    contactPopup.hidden = !isOpen;
  };

  contactToggle.addEventListener("click", () => {
    const isOpen = contactToggle.getAttribute("aria-expanded") === "true";
    setContactPopupOpen(!isOpen);

    if (navigation && navigation.classList.contains("is-open")) {
      navigation.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    }
  });

  contactClose.addEventListener("click", () => {
    setContactPopupOpen(false);
    contactToggle.focus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && contactToggle.getAttribute("aria-expanded") === "true") {
      setContactPopupOpen(false);
      contactToggle.focus();
    }
  });
}

const registrationForm = document.querySelector("#registration-form");
const applicantNameInput = document.querySelector("#applicant-name");
const professionSelect = document.querySelector("#current-profession");
const otherProfessionField = document.querySelector("#other-profession-field");
const otherProfessionInput = document.querySelector("#other-profession");

if (registrationForm && applicantNameInput && professionSelect && otherProfessionField && otherProfessionInput) {
  const updateOtherProfessionField = () => {
    const isOther = professionSelect.value === "Other";
    otherProfessionField.hidden = !isOther;
    otherProfessionInput.disabled = !isOther;
    otherProfessionInput.required = isOther;
    if (!isOther) otherProfessionInput.value = "";
  };

  professionSelect.addEventListener("change", updateOtherProfessionField);

  registrationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const applicantName = applicantNameInput.value.trim();
    const otherProfession = otherProfessionInput.value.trim();
    applicantNameInput.setCustomValidity(applicantName ? "" : "Please enter the applicant name.");
    otherProfessionInput.setCustomValidity(
      professionSelect.value === "Other" && !otherProfession
        ? "Please specify the current profession."
        : ""
    );

    if (!registrationForm.reportValidity()) return;

    const profession = professionSelect.value === "Other"
      ? otherProfession
      : professionSelect.value;
    const message = [
      "Hi, I’d like to register for CareerColors guidance.",
      `Applicant name: ${applicantName}`,
      `Current profession: ${profession}`,
      "Please share the next steps."
    ].join("\n");
    const whatsappUrl = `https://wa.me/919138001812?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}
