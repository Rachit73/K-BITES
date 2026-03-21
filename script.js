const loader = document.getElementById("loader");
const pageShell = document.getElementById("pageShell");
const header = document.getElementById("header");
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const heroBackdrop = document.querySelector(".hero__backdrop");
const revealItems = document.querySelectorAll(".reveal");
const appointmentForm = document.getElementById("appointmentForm");
const formStatus = document.getElementById("formStatus");
const chatbotToggle = document.getElementById("chatbotToggle");
const chatbotPanel = document.getElementById("chatbotPanel");
const chatbotClose = document.getElementById("chatbotClose");
const chatbotForm = document.getElementById("chatbotForm");
const chatInput = document.getElementById("chatInput");
const chatbotMessages = document.getElementById("chatbotMessages");

const conversation = [
  {
    role: "assistant",
    content: "Welcome to BLU By Manjeet. Ask me anything about hair, skin, grooming, treatments, or pricing, and I will guide you like a salon expert."
  }
];

document.body.classList.add("no-scroll");

window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("is-hidden");
    pageShell.classList.add("is-ready");
    document.body.classList.remove("no-scroll");
  }, 1100);
});

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
  if (heroBackdrop) {
    const offset = Math.min(window.scrollY * 0.18, 80);
    heroBackdrop.style.transform = `scale(1.08) translateY(${offset}px)`;
  }
});

navToggle?.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

revealItems.forEach((item) => observer.observe(item));

appointmentForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(appointmentForm);
  const submitButton = appointmentForm.querySelector("button[type='submit']");
  submitButton.disabled = true;
  submitButton.textContent = "Sending...";
  formStatus.classList.remove("is-visible");

  try {
    const response = await fetch(appointmentForm.action, {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" }
    });

    if (!response.ok) {
      throw new Error("Form request failed");
    }

    appointmentForm.reset();
    formStatus.textContent = "Appointment request sent successfully. Our salon team will contact you shortly.";
  } catch (error) {
    formStatus.textContent = "The form UI works and shows success states, but FormSubmit may need your real salon email configured before launch.";
  } finally {
    formStatus.classList.add("is-visible");
    submitButton.disabled = false;
    submitButton.textContent = "Book Now";
  }
});

const appendMessage = (text, type) => {
  const message = document.createElement("div");
  message.className = `chatbot__message chatbot__message--${type}`;
  message.textContent = text;
  chatbotMessages.appendChild(message);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  return message;
};

const setChatLoading = (isLoading) => {
  chatInput.disabled = isLoading;
  const submitButton = chatbotForm.querySelector("button[type='submit']");
  submitButton.disabled = isLoading;
  submitButton.textContent = isLoading ? "Thinking..." : "Send";
};

const openChatbot = () => {
  chatbotPanel.classList.add("is-open");
  chatbotToggle.setAttribute("aria-expanded", "true");
  setTimeout(() => chatInput.focus(), 200);
};

const closeChatbot = () => {
  chatbotPanel.classList.remove("is-open");
  chatbotToggle.setAttribute("aria-expanded", "false");
};

async function getAIReply() {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      messages: conversation.slice(-10)
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.error || "AI request failed");
  }

  return data.reply;
}

chatbotToggle?.addEventListener("click", () => {
  chatbotPanel.classList.contains("is-open") ? closeChatbot() : openChatbot();
});

chatbotClose?.addEventListener("click", closeChatbot);

chatbotForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const question = chatInput.value.trim();
  if (!question) return;

  openChatbot();
  appendMessage(question, "user");
  conversation.push({ role: "user", content: question });
  chatInput.value = "";

  setChatLoading(true);
  const thinkingMessage = appendMessage("Let me think about that for you...", "bot");

  try {
    const reply = await getAIReply();
    thinkingMessage.textContent = reply;
    conversation.push({ role: "assistant", content: reply });
  } catch (error) {
    thinkingMessage.textContent = "The AI assistant is not available right now. Once you add OPENAI_API_KEY in Vercel environment variables, this chatbot will start giving live GPT-powered responses.";
  } finally {
    setChatLoading(false);
    chatInput.focus();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeChatbot();
  }
});
