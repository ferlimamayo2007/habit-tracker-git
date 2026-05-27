// script.js - Gerenciador de Hábitos

const habitInput = document.getElementById('habitInput');
const addHabitBtn = document.getElementById('addHabitBtn');
const habitsList = document.getElementById('habitsList');

let habits = JSON.parse(localStorage.getItem('habits')) || [];

function saveHabits() {
    localStorage.setItem('habits', JSON.stringify(habits));
}

function updateProgress() {
    const total = habits.length;
    const completed = habits.filter(h => h.completed).length;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
    
    document.getElementById('progressBar').style.width = `${percentage}%`;
    document.getElementById('progressText').textContent = `${percentage}% concluído hoje`;
}

function renderHabits() {
    habitsList.innerHTML = '';
    updateProgress();
    habits.forEach((habit, index) => {
        const li = document.createElement('li');
        li.className = `habit-item ${habit.completed ? 'completed' : ''}`;

        li.innerHTML = `
            <div class="habit-info">
                <div class="habit-checkbox ${habit.completed ? 'checked' : ''}" onclick="toggleHabit(${index})"></div>
                <span class="habit-name">${habit.name}</span>
            </div>
            <button class="delete-habit" onclick="deleteHabit(${index})">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </button>
        `;
        habitsList.appendChild(li);
    });
}

function addHabit() {
    const name = habitInput.value.trim();
    if (name) {
        habits.push({ name, completed: false });
        habitInput.value = '';
        saveHabits();
        renderHabits();
    }
}

function toggleHabit(index) {
    habits[index].completed = !habits[index].completed;
    saveHabits();
    renderHabits();
}

function deleteHabit(index) {
    if (confirm('Tem certeza que deseja excluir este hábito?')) {
        habits.splice(index, 1);
        saveHabits();
        renderHabits();
    }
}

addHabitBtn.addEventListener('click', addHabit);
habitInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addHabit();
});

// Alternar Tema (Dark Mode)
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    document.body.setAttribute('data-theme', isDark ? 'light' : 'dark');
});

renderHabits();
