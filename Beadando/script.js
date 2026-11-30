const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

if (menuButton && mainNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    mainNav.classList.toggle("is-open", !isOpen);
  });
}

document.querySelectorAll("figure img").forEach((image) => {
  if (!image.hasAttribute("fetchpriority")) image.loading = "lazy";
});

document.querySelectorAll(".reveal").forEach((item, index) => {
  window.setTimeout(() => item.classList.add("is-visible"), index * 90);
});

const categoryFilter = document.querySelector("#category-filter");
const gameCards = document.querySelectorAll(".game-card");
const gameCount = document.querySelector("#game-count");

if (categoryFilter && gameCount) {
  const updateGameList = () => {
    const selectedCategory = categoryFilter.value;
    let visibleGames = 0;

    gameCards.forEach((card) => {
      const isVisible = selectedCategory === "all" || card.dataset.category === selectedCategory;
      card.hidden = !isVisible;
      if (isVisible) visibleGames += 1;
    });

    gameCount.textContent = `${visibleGames} játék`;
  };

  categoryFilter.addEventListener("change", updateGameList);
  updateGameList();
}

const ratingForm = document.querySelector("#rating-form");

if (ratingForm) {
  const status = document.querySelector("#form-status");
  const nameInput = document.querySelector("#player-name");
  const emailInput = document.querySelector("#player-email");
  const gameInput = document.querySelector("#game-choice");
  const dateInput = document.querySelector("#played-date");
  const ratingInputs = ratingForm.querySelectorAll('input[name="rating"]');
  const consentInput = document.querySelector("#rating-consent");
  const ratingField = ratingForm.querySelector(".choice-field");
  const fields = [
    { input: nameInput, error: document.querySelector("#name-error") },
    { input: emailInput, error: document.querySelector("#email-error") },
    { input: gameInput, error: document.querySelector("#game-error") },
    { input: dateInput, error: document.querySelector("#date-error") },
    { input: consentInput, error: document.querySelector("#consent-error") }
  ];

  const setError = (input, error, message) => {
    error.textContent = message;
    if (message) {
      input.setAttribute("aria-invalid", "true");
    } else {
      input.removeAttribute("aria-invalid");
    }
  };

  const validateField = (input) => {
    let message = "";

    if (input === nameInput && input.value.trim().length < 2) {
      message = "Adj meg legalább 2 karaktert.";
    } else if (input === emailInput && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
      message = "Adj meg egy érvényes e-mail-címet.";
    } else if (input === gameInput && !input.value) {
      message = "Válaszd ki az értékelt játékot.";
    } else if (input === dateInput) {
      const selectedDate = new Date(`${input.value}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (!input.value || Number.isNaN(selectedDate.getTime()) || selectedDate > today) {
        message = "Válassz egy mai vagy korábbi dátumot.";
      }
    } else if (input === consentInput && !input.checked) {
      message = "A bemutató űrlap használatához szükséges a jelölőnégyzet.";
    }

    return message;
  };

  fields.forEach(({ input, error }) => {
    const clearError = () => setError(input, error, "");
    input.addEventListener("input", clearError);
    input.addEventListener("change", clearError);
  });

  ratingInputs.forEach((input) => {
    input.addEventListener("change", () => {
      document.querySelector("#rating-error").textContent = "";
      ratingField.classList.remove("is-invalid");
      ratingInputs.forEach((option) => option.removeAttribute("aria-invalid"));
    });
  });

  ratingForm.addEventListener("reset", () => {
    window.setTimeout(() => {
      fields.forEach(({ input, error }) => setError(input, error, ""));
      document.querySelector("#rating-error").textContent = "";
      ratingField.classList.remove("is-invalid");
      ratingInputs.forEach((input) => input.removeAttribute("aria-invalid"));
      status.textContent = "";
      status.classList.remove("is-success");
    }, 0);
  });

  ratingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";
    status.classList.remove("is-success");
    let firstInvalid = null;
    let isValid = true;

    fields.forEach(({ input, error }) => {
      const message = validateField(input);
      setError(input, error, message);
      if (message) {
        isValid = false;
        if (!firstInvalid) firstInvalid = input;
      }
    });

    const selectedRating = ratingForm.querySelector('input[name="rating"]:checked');
    const ratingError = document.querySelector("#rating-error");
    ratingError.textContent = selectedRating ? "" : "Válassz egy 1 és 5 közötti értéket.";
    ratingField.classList.toggle("is-invalid", !selectedRating);
    ratingInputs.forEach((input) => {
      if (selectedRating) {
        input.removeAttribute("aria-invalid");
      } else {
        input.setAttribute("aria-invalid", "true");
      }
    });

    if (!selectedRating) {
      isValid = false;
      if (!firstInvalid) firstInvalid = ratingInputs[0];
    }

    if (!isValid) {
      status.textContent = "Kérjük, javítsd a megjelölt mezőket.";
      firstInvalid.focus();
      return;
    }

    const confirmation = document.createElement("p");
    confirmation.textContent = `Köszönjük, ${nameInput.value.trim()}! A(z) ${gameInput.value} játékra adott értékelésed: ${selectedRating.value} / 5. Ez csak helyi bemutató, az adatlapot nem tároljuk.`;
    status.replaceChildren(confirmation);
    status.classList.add("is-success");
  });
}
