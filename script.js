// Get references to elements
const frontPage = document.getElementById("front-page");
const yesPage = document.getElementById("yes-page");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const bgMusic = document.getElementById("bg-music");

// Function to get a random position on the screen (keeping button inside viewport)
function getRandomPosition(button) {
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const buttonWidth = button.offsetWidth;
  const buttonHeight = button.offsetHeight;

  // Ensure the button stays fully on screen
  const maxX = viewportWidth - buttonWidth;
  const maxY = viewportHeight - buttonHeight;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  return { x: randomX, y: randomY };
}

// Function to move the "No" button to a random position with smooth animation
function moveNoButton() {
  const newPos = getRandomPosition(noBtn);
  noBtn.style.transition = "all 0.5s ease"; // Smooth animation
  noBtn.style.position = "absolute";
  noBtn.style.left = `${newPos.x}px`;
  noBtn.style.top = `${newPos.y}px`;
}

// Event listener for mouse movement near the "No" button
document.addEventListener("mousemove", (event) => {
  const rect = noBtn.getBoundingClientRect();
  const mouseX = event.clientX;
  const mouseY = event.clientY;

  // Check if mouse is within 50px of the button (proximity detection)
  const distance = Math.sqrt(
    (mouseX - (rect.left + rect.width / 2)) ** 2 +
      (mouseY - (rect.top + rect.height / 2)) ** 2,
  );

  if (distance < 50) {
    moveNoButton(); // Move the button if mouse is too close
  }
});

// Event listener for "Yes" button click
yesBtn.addEventListener("click", () => {
  // Hide front page and show yes page with fade effect
  frontPage.classList.add("hidden");
  yesPage.classList.remove("hidden");

  // Play background music
  bgMusic.play();

  // Optional: Add any additional animations or effects here if needed
});
