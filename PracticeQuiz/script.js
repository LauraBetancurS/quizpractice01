// 🟨 Lista de palabras posibles que aparecerán desordenadas en el juego
const words = ['javascript', 'pantalla', 'teclado', 'interfaz', 'variable'];

// 🟩 Conectamos los elementos del HTML con JavaScript usando su ID
const scrambledEl = document.getElementById('scrambled-word');     // Donde se muestra la palabra desordenada
const inputEl = document.getElementById('user-input');             // Campo donde el usuario escribe su respuesta
const checkBtn = document.getElementById('check-btn');             // Botón para verificar la respuesta
const randomBtn = document.getElementById('random-btn');           // Botón para mostrar otra palabra al azar
const messageEl = document.getElementById('message');              // Donde se muestra el mensaje de acierto/error
const correctEl = document.getElementById('correct-count');        // Muestra cuántas respuestas correctas llevas
const incorrectEl = document.getElementById('incorrect-count');    // Muestra cuántas respuestas incorrectas llevas

// 🧠 Variables para guardar el estado actual del juego
let currentWord = '';     // Guarda la palabra correcta que el usuario debe adivinar
let correct = 0;          // Contador de respuestas correctas
let incorrect = 0;        // Contador de respuestas incorrectas

// 🔀 Función para desordenar las letras de una palabra
function scramble(word) {
  // Convierte la palabra en un arreglo de letras, las ordena al azar y vuelve a unirlas
  return word
    .split('')                        // 'teclado' → ['t', 'e', 'c', 'l', 'a', 'd', 'o']
    .sort(() => Math.random() - 0.5) // Reordena aleatoriamente el arreglo
    .join('');                        // ['a', 'c', 'o', 't', 'd', 'e', 'l'] → 'acotdel'
}

// 🎲 Función para mostrar una nueva palabra desordenada
function showRandomWord() {
  // Elegimos una palabra al azar de la lista
  const randomIndex = Math.floor(Math.random() * words.length);
  currentWord = words[randomIndex]; // Guardamos la palabra original sin desordenar

  // Desordenamos la palabra y la mostramos en la pantalla
  scrambledEl.textContent = scramble(currentWord);

  // Limpiamos el campo de entrada y el mensaje anterior
  inputEl.value = '';
  messageEl.textContent = '';
}

// ✅❌ Función para verificar la respuesta del usuario
function checkAnswer() {
  // Obtenemos la respuesta del usuario, quitamos espacios y la pasamos a minúscula
  const answer = inputEl.value.trim().toLowerCase();

  // Verificamos si la respuesta es correcta
  if (answer === currentWord) {
    // Si acierta, mostramos mensaje positivo
    messageEl.textContent = '🎉 Correcto!';
    correct++;                            // Sumamos al contador
    correctEl.textContent = correct;      // Actualizamos el número en pantalla
    showRandomWord();                     // Mostramos nueva palabra automáticamente
  } else {
    // Si se equivoca, mostramos mensaje de error
    messageEl.textContent = '❌ Inténtalo de nuevo!';
    incorrect++;                          // Sumamos al contador de errores
    incorrectEl.textContent = incorrect;  // Actualizamos el número en pantalla
  }
}

// 🖱️ Conectamos los botones con las funciones del juego
checkBtn.addEventListener('click', checkAnswer);     // Al hacer clic en "Verificar", llama a checkAnswer()
randomBtn.addEventListener('click', showRandomWord); // Al hacer clic en "Random", muestra una palabra nueva

// 🚀 Al cargar la página, mostramos automáticamente la primera palabra
showRandomWord();
