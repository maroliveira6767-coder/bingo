// Estado do Jogo
let drawnNumbers = [];
const totalNumbers = 75;

// Elementos DOM
const lastNumberDisplay = document.getElementById("last-number");
const drawBtn = document.getElementById("draw-btn");
const resetBtn = document.getElementById("reset-btn");
const boardDisplay = document.getElementById("board");
const cardGrid = document.getElementById("card-grid");
const newCardBtn = document.getElementById("new-card-btn");

// 1. INICIALIZAR PAINEL GERAL (1 a 75)
function initBoard() {
  boardDisplay.innerHTML = "";
  for (let i = 1; i <= totalNumbers; i++) {
    const numDiv = document.createElement("div");
    numDiv.classList.add("board-num");
    numDiv.id = `board-num-${i}`;
    numDiv.innerText = i;
    boardDisplay.appendChild(numDiv);
  }
}

// 2. SORTEAR NÚMERO
drawBtn.addEventListener("click", () => {
  if (drawnNumbers.length >= totalNumbers) {
    alert("Todos os números já foram sorteados!");
    return;
  }

  let nextNum;
  do {
    nextNum = Math.floor(Math.random() * totalNumbers) + 1;
  } while (drawnNumbers.includes(nextNum));

  drawnNumbers.push(nextNum);

  // Atualizar tela
  lastNumberDisplay.innerText = nextNum;
  document.getElementById(`board-num-${nextNum}`).classList.add("active");
});

// REINICIAR JOGO
resetBtn.addEventListener("click", () => {
  drawnNumbers = [];
  lastNumberDisplay.innerText = "--";
  initBoard();
});

// 3. GERAR CARTELA DO JOGADOR
// Regras do Bingo 75: B (1-15), I (16-30), N (31-45), G (46-60), O (61-75)
function generateCard() {
  cardGrid.innerHTML = "";

  const columns = [
    getRandomRange(1, 15, 5),
    getRandomRange(16, 30, 5),
    getRandomRange(31, 45, 5),
    getRandomRange(46, 60, 5),
    getRandomRange(61, 75, 5),
  ];

  // Matriz 5x5 (linha por linha)
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      const cell = document.createElement("div");
      cell.classList.add("card-cell");

      // Centro é espaço livre
      if (row === 2 && col === 2) {
        cell.classList.add("free");
        cell.innerText = "FREE";
      } else {
        cell.innerText = columns[col][row];
        // Clique para marcar/desmarcar o número
        cell.addEventListener("click", () => {
          cell.classList.toggle("marked");
        });
      }

      cardGrid.appendChild(cell);
    }
  }
}

// Função auxiliar para gerar números únicos por coluna
function getRandomRange(min, max, count) {
  const nums = [];
  while (nums.length < count) {
    const rand = Math.floor(Math.random() * (max - min + 1)) + min;
    if (!nums.includes(rand)) nums.push(rand);
  }
  return nums;
}

newCardBtn.addEventListener("click", generateCard);

// Inicialização
initBoard();
generateCard();