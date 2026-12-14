const menuToggle = document.querySelector(".menutoggle");
const primaryNavigation = document.querySelector("#primaryNavigation");

if (menuToggle && primaryNavigation) {
  const setMenuOpen = (isOpen) => {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );
    primaryNavigation.classList.toggle("is-open", isOpen);
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  primaryNavigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("click", (event) => {
    if (
      menuToggle.getAttribute("aria-expanded") === "true" &&
      event.target instanceof Node &&
      !menuToggle.contains(event.target) &&
      !primaryNavigation.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      menuToggle.getAttribute("aria-expanded") === "true"
    ) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
}

// Animation

const aiMessage = document.querySelector(".ai-message");
const typingIndicator = document.querySelector(".typing");
const reducedMotionQuery = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
);

if (aiMessage && typingIndicator) {
  const replies = [
    "Here are three engaging openers tailored to your audience.",
    "Ask a question your customers are already thinking about.",
    "Share one quick tip that makes their day a little easier.",
  ];
  let replyIndex = 0;
  let activeReply = replies[0];
  let cycleTimeout;
  let typingInterval;

  const stopTyping = () => {
    window.clearTimeout(cycleTimeout);
    window.clearInterval(typingInterval);
    aiMessage.classList.remove("is-typing");
    typingIndicator.hidden = true;
  };

  const showNextReply = () => {
    if (reducedMotionQuery.matches) {
      return;
    }

    activeReply = replies[replyIndex];
    replyIndex = (replyIndex + 1) % replies.length;
    aiMessage.textContent = "";
    aiMessage.classList.add("is-typing");
    typingIndicator.hidden = false;

    cycleTimeout = window.setTimeout(() => {
      typingIndicator.hidden = true;
      let characterIndex = 0;

      typingInterval = window.setInterval(() => {
        characterIndex += 1;
        aiMessage.textContent = activeReply.slice(0, characterIndex);

        if (characterIndex >= activeReply.length) {
          window.clearInterval(typingInterval);
          aiMessage.classList.remove("is-typing");
          cycleTimeout = window.setTimeout(showNextReply, 3200);
        }
      }, 32);
    }, 850);
  };

  reducedMotionQuery.addEventListener("change", (event) => {
    if (event.matches) {
      stopTyping();
      aiMessage.textContent = activeReply;
    } else {
      showNextReply();
    }
  });

  if (!reducedMotionQuery.matches) {
    showNextReply();
  }
}

const enquiryForm = document.querySelector("#enquiryForm");

if (enquiryForm) {
  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(enquiryForm);
    const subject = `Website enquiry — ${formData.get("business") || formData.get("name")}`;
    const body = [
      `Name: ${formData.get("name")}`,
      `Business: ${formData.get("business") || "Not provided"}`,
      `Email: ${formData.get("email")}`,
      `Phone: ${formData.get("phone") || "Not provided"}`,
      `Industry: ${formData.get("industry")}`,
      `Package: ${formData.get("package")}`,
      `Current social media: ${formData.get("social") || "Not provided"}`,
      "",
      "What help is needed:",
      formData.get("message"),
    ].join("\n");

    window.location.href = `mailto:hookdsocialmedia@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
