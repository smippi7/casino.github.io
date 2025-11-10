const images = [
  "./images/cherry.png", 
  "./images/lemon.png", 
  "./images/banana.png", 
  "./images/mango.png", 
  "./images/orange.png"
];

const playerName = prompt("Введіть своє ім’я:");
const slotsDiv = document.getElementById("slots");
const resultDiv = document.getElementById("result");
const spinBtn = document.getElementById("spinBtn");

if (!playerName || playerName.trim() === "") {
  alert("Ім’я не може бути порожнім! Сторінка перезавантажиться.");
  location.reload();
}

let attempts = 0;
let win = false;


for (let i = 0; i < 9; i++) {
  const slot = document.createElement("div");
  slot.classList.add("slot");
  const img = document.createElement("img");
  img.src = images[Math.floor(Math.random() * images.length)];
  slot.appendChild(img);
  slotsDiv.appendChild(slot);
}

spinBtn.addEventListener("click", spin);

function spin() {
  if (attempts >= 3) {
    resultDiv.textContent = "Гру завершено! Оновіть сторінку, щоб почати знову.";
    return;
  }

  const slotImages = document.querySelectorAll(".slot img");

  slotImages.forEach(img => img.classList.add("spin"));

  setTimeout(() => {
    const grid = generateGrid();

    grid.flat().forEach((imgPath, i) => {
      slotImages[i].src = imgPath;
      slotImages[i].classList.remove("spin");
    });

    attempts++;

    for (let row = 0; row < 3; row++) {
      if (
        grid[row][0] === grid[row][1] &&
        grid[row][1] === grid[row][2]
      ) {
        win = true;
      }
    }

    if (attempts === 3 || win) {
      if (win) {
        resultDiv.innerHTML = `<h3>Вітаємо, ${playerName}! Ви перемогли!</h3>`;
      } else {
        resultDiv.innerHTML = `<h3>${playerName}, цього разу не пощастило. Спробуйте ще!</h3>`;
      }
      spinBtn.textContent = "Почати знову";
      spinBtn.onclick = () => location.reload();
    }

  }, 1800); 
}

function generateGrid() {
  const grid = [];

  for (let col = 0; col < 3; col++) {
    const shuffled = [...images].sort(() => 0.5 - Math.random()).slice(0, 3);
    for (let row = 0; row < 3; row++) {
      if (!grid[row]) grid[row] = [];
      grid[row][col] = shuffled[row];
    }
  }

  return grid;
}
