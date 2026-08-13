document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');

    // 로컬 스토리지에서 데이터 불러오기
    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    // 데이터를 로컬 스토리지에 저장
    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    // 할 일 목록 렌더링
    function renderTodos() {
        todoList.innerHTML = '';
        todos.forEach((todo, index) => {
            const li = document.createElement('li');
            if (todo.completed) {
                li.classList.add('completed');
            }

            const span = document.createElement('span');
            span.classList.add('todo-text');
            span.textContent = todo.text;
            // 텍스트 클릭 시 완료 상태 토글
            span.addEventListener('click', () => toggleTodo(index));

            const deleteBtn = document.createElement('button');
            deleteBtn.classList.add('delete-btn');
            deleteBtn.textContent = '삭제';
            deleteBtn.addEventListener('click', () => deleteTodo(index));

            li.appendChild(span);
            li.appendChild(deleteBtn);
            todoList.appendChild(li);
        });
    }

    // 할 일 추가
    function addTodo(e) {
        e.preventDefault();
        const text = todoInput.value.trim();
        if (text !== '') {
            todos.push({ text, completed: false });
            todoInput.value = '';
            saveTodos();
            renderTodos();
        }
    }

    // 할 일 완료 상태 토글
    function toggleTodo(index) {
        todos[index].completed = !todos[index].completed;
        saveTodos();
        renderTodos();
    }

    // 할 일 삭제
    function deleteTodo(index) {
        todos.splice(index, 1);
        saveTodos();
        renderTodos();
    }

    // 이벤트 리스너 등록
    todoForm.addEventListener('submit', addTodo);
    
    // 초기 렌더링
    renderTodos();
});
