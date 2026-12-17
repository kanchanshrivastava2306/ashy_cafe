(() => {
  const navbar = document.querySelector(".navbar");
  if (navbar && !document.body.classList.contains("login-page")) {
    const authLink = document.createElement("a");
    authLink.className = "btn auth-button";
    const user = readDemoUser();
    authLink.href = user ? "#" : "./login.html";
    authLink.textContent = user ? "Sign out" : "Sign in";
    if (user) {
      authLink.setAttribute("aria-label", `Sign out ${user}`);
      authLink.addEventListener("click", (event) => {
        event.preventDefault();
        localStorage.removeItem("ashyCafeUser");
        window.location.reload();
      });
    }
    navbar.append(authLink);
  }

  function readDemoUser() {
    try {
      return localStorage.getItem("ashyCafeUser");
    } catch {
      return null;
    }
  }

  const loginForm = document.querySelector("#login-form");
  if (loginForm) {
    const emailInput = loginForm.elements.email;
    const passwordInput = loginForm.elements.password;
    const message = document.querySelector("#login-message");
    const toggle = document.querySelector(".password-toggle");
    toggle?.addEventListener("click", () => {
      const showing = passwordInput.type === "password";
      passwordInput.type = showing ? "text" : "password";
      toggle.textContent = showing ? "Hide" : "Show";
      toggle.setAttribute(
        "aria-label",
        `${showing ? "Hide" : "Show"} password`,
      );
      toggle.setAttribute("aria-pressed", String(showing));
    });
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      message.textContent = "";
      if (!emailInput.validity.valid) {
        message.textContent = "Enter a valid email address to continue.";
        emailInput.focus();
        return;
      }
      if (passwordInput.value.length < 6) {
        message.textContent = "Your password must be at least 6 characters.";
        passwordInput.focus();
        return;
      }
      const email = emailInput.value.trim().toLowerCase();
      try {
        localStorage.setItem("ashyCafeUser", email);
        message.textContent = "You're signed in. Welcome to AsHy Cafe!";
        window.setTimeout(() => {
          window.location.href = "../index.html";
        }, 700);
      } catch {
        message.textContent =
          "Sign-in could not be saved in this browser. Check your privacy settings and try again.";
      }
    });
  }

  if (!navbar) return;

  const menuCards = [...document.querySelectorAll(".food-card")];
  if (menuCards.length && document.querySelector(".order-section")) {
    const search = document.createElement("input");
    search.type = "search";
    search.className = "menu-search";
    search.placeholder = "Search menu items...";
    search.setAttribute("aria-label", "Search menu items");
    const menuSection = document.querySelector(".featured");
    menuSection?.prepend(search);
    search.addEventListener("input", () => {
      const query = search.value.trim().toLocaleLowerCase();
      menuCards.forEach((card) => {
        card.hidden = !card.textContent.toLocaleLowerCase().includes(query);
      });
    });
  }
})();
