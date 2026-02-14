document.addEventListener("DOMContentLoaded", () => {

  const range = document.getElementById("loveRange");
  const text = document.getElementById("rangeText");

  const descriptions = [
    "As if, keep trying 😐",
    "C'mon a little more 🤨",
    "Ur getting closer 🙃",
    "Good b..*censored* 😏",
    "U goot it my love ❤️❤️❤️"
  ];

  range.addEventListener("input", () => {
    text.textContent = descriptions[range.value];
  });

});
