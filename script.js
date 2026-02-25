// script.js
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("fade-in");

  // Spinner setup
  const spinner = document.createElement("div");
  spinner.id = "spinner";
  spinner.textContent = "🌞"; 
  document.body.appendChild(spinner);

  // Page transitions
  const links = document.querySelectorAll("nav ul li a");
  links.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const target = e.target.href;

      document.body.classList.remove("fade-in");
      document.body.classList.add("fade-out");

      spinner.style.display = "block";

      setTimeout(() => {
        window.location.href = target;
      }, 1000);
    });
  });

  // 🎯 Quote Slideshow with Pause/Play + Next/Previous
  const quotes = [
    "✨ Believe in yourself and all that you are.",
    "🌟 Every day is a new beginning.",
    "💪 Push harder than yesterday if you want a different tomorrow.",
    "🌸 You are capable of amazing things.",
    "🔥 Don’t stop until you’re proud.",
    "🌈 Positivity always wins… always.",
    "🚀 Success doesn’t come from what you do occasionally, it comes from what you do consistently.",
    "🌻 Keep your face always toward the sunshine—and shadows will fall behind you.",
    "🏆 Great things never come from comfort zones.",
    "💡 Your limitation—it’s only your imagination."
  ];

  const quoteElement = document.querySelector(".quote");
  const toggleBtn = document.querySelector("#toggleQuotes");
  const nextBtn = document.querySelector("#nextQuote");
  const prevBtn = document.querySelector("#prevQuote");

  let index = 0;
  let isPlaying = true;
  let interval;

  function showQuote() {
    quoteElement.textContent = quotes[index];
    quoteElement.classList.remove("fade-in");
    void quoteElement.offsetWidth; // restart animation
    quoteElement.classList.add("fade-in");
  }

  function startSlideshow() {
    interval = setInterval(() => {
      index = (index + 1) % quotes.length;
      showQuote();
    }, 4000);
  }

  function stopSlideshow() {
    clearInterval(interval);
  }

  if (quoteElement) {
    showQuote();
    startSlideshow();

    // Pause/Play toggle
    toggleBtn.addEventListener("click", () => {
      if (isPlaying) {
        stopSlideshow();
        toggleBtn.textContent = "▶️ Play Quotes";
      } else {
        startSlideshow();
        toggleBtn.textContent = "⏸️ Pause Quotes";
      }
      isPlaying = !isPlaying;
    });

    // Next button
    nextBtn.addEventListener("click", () => {
      stopSlideshow();
      index = (index + 1) % quotes.length;
      showQuote();
    });

    // Previous button
    prevBtn.addEventListener("click", () => {
      stopSlideshow();
      index = (index - 1 + quotes.length) % quotes.length;
      showQuote();
    });
  }
});