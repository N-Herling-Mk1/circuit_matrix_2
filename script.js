// Get canvas and context
const canvas = document.getElementById("binary-canvas");
const ctx = canvas.getContext("2d");

// Full screen canvas
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Characters to show
const binaryChars = ["0", "1"];
const fontSize = 16;
const columns = canvas.width / fontSize;

// Create an array of drops for each column
const drops = Array.from({ length: columns }).fill(1);

function drawMatrix() {
  // Semi-transparent black background for fading effect
  ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Set text color and font
  ctx.fillStyle = "#0F0"; // Green
  ctx.font = `${fontSize}px monospace`;

  // Draw characters
  drops.forEach((y, i) => {
    const text = binaryChars[Math.floor(Math.random() * binaryChars.length)];
    const x = i * fontSize;
    ctx.fillText(text, x, y * fontSize);

    // Reset drop or move down
    if (y * fontSize > canvas.height || Math.random() > 0.975) {
      drops[i] = 0;
    }

    drops[i]++;
  });
}

// Animate
setInterval(drawMatrix, 50);

// Update canvas on resize
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
