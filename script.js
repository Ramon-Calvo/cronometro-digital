// Variables del cronómetro
let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;
let lapCounter = 0;

// Elementos del DOM
const timeDisplay = document.getElementById('time');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapsList = document.getElementById('lapsList');

// Event Listeners
startBtn.addEventListener('click', startChronometer);
stopBtn.addEventListener('click', stopChronometer);
resetBtn.addEventListener('click', resetChronometer);
lapBtn.addEventListener('click', recordLap);

// Función para formatear el tiempo
function formatTime(milliseconds) {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const ms = milliseconds % 1000;
    
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(ms).padStart(3, '0')}`;
}

// Función para actualizar el display
function updateDisplay() {
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;
    timeDisplay.textContent = formatTime(elapsedTime);
}

// Iniciar cronómetro
function startChronometer() {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(updateDisplay, 10);
        isRunning = true;
        
        // Actualizar estado de botones
        startBtn.disabled = true;
        stopBtn.disabled = false;
        lapBtn.disabled = false;
    }
}

// Detener cronómetro
function stopChronometer() {
    if (isRunning) {
        clearInterval(timerInterval);
        isRunning = false;
        
        // Actualizar estado de botones
        startBtn.disabled = false;
        stopBtn.disabled = true;
        lapBtn.disabled = true;
    }
}

// Reiniciar cronómetro
function resetChronometer() {
    clearInterval(timerInterval);
    startTime = 0;
    elapsedTime = 0;
    isRunning = false;
    lapCounter = 0;
    
    timeDisplay.textContent = '00:00:00.000';
    
    // Actualizar estado de botones
    startBtn.disabled = false;
    stopBtn.disabled = true;
    lapBtn.disabled = true;
    
    // Limpiar lista de vueltas
    lapsList.innerHTML = '<p class="empty-message">No hay tiempos registrados</p>';
}

// Registrar vuelta
function recordLap() {
    if (isRunning) {
        lapCounter++;
        
        // Remover mensaje vacío si existe
        const emptyMessage = lapsList.querySelector('.empty-message');
        if (emptyMessage) {
            emptyMessage.remove();
        }
        
        // Crear elemento de vuelta
        const lapItem = document.createElement('div');
        lapItem.className = 'lap-item';
        
        const lapNumber = document.createElement('span');
        lapNumber.className = 'lap-number';
        lapNumber.textContent = `Vuelta #${lapCounter}`;
        
        const lapTime = document.createElement('span');
        lapTime.className = 'lap-time';
        lapTime.textContent = formatTime(elapsedTime);
        
        lapItem.appendChild(lapNumber);
        lapItem.appendChild(lapTime);
        
        // Insertar al principio de la lista
        lapsList.insertBefore(lapItem, lapsList.firstChild);
    }
}
