// Countdown Timer
const launchDate = new Date("Feb 15, 2026 00:00:00").getTime();

const timer = setInterval(() => {
  const now = new Date().getTime();
  const distance = launchDate - now;

  if (distance < 0) {
    clearInterval(timer);
    document.querySelector(".countdown").innerHTML = "<h3>We're Live!</h3>";
    return;
  }

  document.getElementById("days").innerText = Math.floor(distance / (1000 * 60 * 60 * 24));
  document.getElementById("hours").innerText = Math.floor((distance / (1000 * 60 * 60)) % 24);
  document.getElementById("minutes").innerText = Math.floor((distance / (1000 * 60)) % 60);
  document.getElementById("seconds").innerText = Math.floor((distance / 1000) % 60);
}, 1000);

// Email Form
document.getElementById("emailForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you! You’ll be notified when we launch ☕✨");
  this.reset();
});
document.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 10;
  const y = (e.clientY / window.innerHeight - 0.5) * 10;
  document.body.style.backgroundPosition = `${50 + x}% ${50 + y}%`;
});

