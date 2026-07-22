
let tasks = JSON.parse(localStorage.getItem("tasks")) || [
    { text: "Complete internship projects upgrade", completed: false, priority: "high" },
    { text: "Prepare summer presentation slides", completed: false, priority: "high" },
    { text: "Review engineering coursework", completed: true, priority: "medium" },
    { text: "Read documentation on Next.js", completed: false, priority: "low" }
];
let currentFilter = 'all';
let editingIndex = null;

const taskInput = document.getElementById('taskInput');
const prioritySelect = document.getElementById('prioritySelect');
const searchInput = document.getElementById('searchInput');
const taskList = document.getElementById('taskList');
const countElement = document.getElementById('count');
const currentDateElement = document.getElementById('currentDate');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');

const editModal = document.getElementById('editModal');
const editTaskInput = document.getElementById('editTaskInput');
const editPrioritySelect = document.getElementById('editPrioritySelect');

function displayCurrentDate() {
    if (!currentDateElement) return;
    const options = { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' };
    const today = new Date();
    currentDateElement.textContent = today.toLocaleDateString('en-US', options);
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    updateProgress();
}

function updateProgress() {
    if (tasks.length === 0) {
        progressBar.style.width = '0%';
        progressText.textContent = '0%';
        return;
    }
    
    const completedCount = tasks.filter(t => t.completed).length;
    const percentage = Math.round((completedCount / tasks.length) * 100);
    
    progressBar.style.width = `${percentage}%`;
    progressText.textContent = `${percentage}%`;
}

function addTask() {
    const text = taskInput.value.trim();
    if (text === "") {
        alert("Please enter a challenge name!");
        return;
    }
    
    const priority = prioritySelect.value;
    
    tasks.unshift({
        text: text,
        completed: false,
        priority: priority
    });
    
    taskInput.value = "";
    saveTasks();
    showTasks();
}

function showTasks() {
    taskList.innerHTML = "";
    
    const searchQuery = searchInput.value.toLowerCase().trim();
    
    let filteredTasks = tasks.filter(task => {
        if (currentFilter === 'active') return !task.completed;
        if (currentFilter === 'completed') return task.completed;
        return true;
    });
    
    if (searchQuery !== "") {
        filteredTasks = filteredTasks.filter(task => 
            task.text.toLowerCase().includes(searchQuery)
        );
    }
    
    filteredTasks.forEach((task, index) => {
        const realIndex = tasks.indexOf(task);
        
        const li = document.createElement('li');
        if (task.completed) li.classList.add('completed');
        
        const checkboxClass = task.completed ? 'fa-check-circle' : 'fa-circle';
        
        li.innerHTML = `
            <div class="task-item-left">
                <span class="task-checkbox-wrapper" onclick="toggleTaskStatus(${realIndex})">
                    <i class="far ${checkboxClass}"></i>
                </span>
                <span class="task-text-content" onclick="toggleTaskStatus(${realIndex})">
                    ${escapeHTML(task.text)}
                </span>
                <span class="priority-tag ${task.priority}">${task.priority}</span>
            </div>
            <div class="task-actions">
                <i class="fas fa-edit action-icon edit-action" onclick="openEditModal(${realIndex})"></i>
                <i class="fas fa-trash action-icon delete-action" onclick="deleteTask(${realIndex})"></i>
            </div>
        `;
        
        taskList.appendChild(li);
    });
    
    const remainingCount = tasks.filter(t => !t.completed).length;
    countElement.textContent = `${remainingCount} task${remainingCount !== 1 ? 's' : ''} left`;
    
    updateProgress();
}

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

function toggleTaskStatus(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    showTasks();
}


function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    showTasks();
}


function setFilter(filterType) {
    currentFilter = filterType;
    
   
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-filter') === filterType) {
            btn.classList.add('active');
        }
    });
    
    showTasks();
}

function filterAndSearchTasks() {
    showTasks();
}

function clearCompleted() {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    showTasks();
}


function openEditModal(index) {
    editingIndex = index;
    const task = tasks[index];
    editTaskInput.value = task.text;
    editPrioritySelect.value = task.priority;
    editModal.classList.add('active');
}

function closeEditModal() {
    editModal.classList.remove('active');
    editingIndex = null;
}

function saveEditedTask() {
    const newText = editTaskInput.value.trim();
    if (newText === "") {
        alert("Task description cannot be empty!");
        return;
    }
    
    tasks[editingIndex].text = newText;
    tasks[editingIndex].priority = editPrioritySelect.value;
    
    saveTasks();
    closeEditModal();
    showTasks();
}

document.getElementById('taskInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    displayCurrentDate();
    showTasks();
});
