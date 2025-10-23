const container = document.getElementById('container');

function createGrid(size) {
  container.innerHTML = '';
  const squareSize = 960 / size; 

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement('div'); 
    square.classList.add('square');               
    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;

    square.addEventListener('mouseover', () => {
      square.style.backgroundColor = 'darkred';
    });

    container.appendChild(square); 
  }
}

createGrid(6);

const resetButton = document.getElementById('reset');
resetButton.addEventListener('click', () => {
  let newSize = prompt("Enter new grid size (max 100):");
  newSize = Math.min(100, Number(newSize)); 
  createGrid(newSize);
});