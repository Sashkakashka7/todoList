const input = document.querySelector("[data-text-field]");
const addTodoBtb = document.querySelector("[data-add-todo-btn]");
const container = document.querySelector("[data-todo-container]");

const todoList = JSON.parse(localStorage.getItem("todos")) || [];

const saveToLocalStorage = () => {
    localStorage.setItem("todos", JSON.stringify(todoList))

}

addTodoBtb.addEventListener("click", () => {
    if (input.value) {
        todoList.push(input.value.trim())
        input.value = "";

        saveToLocalStorage();

        render();
    }
});

const createElement = (tagName, textContent) => {
    const element = document.createElement(tagName);
    element.textContent = textContent;

    return element;
}

const removeTodo = (index) => {
    todoList.splice(index, 1);
            saveToLocalStorage();
            render();
}

const render = () => {
    container.innerHTML = "";
    todoList.forEach((todo, index) => {
        const todoElement = createElement("div", todo);
        const removeBtn = createElement("button", "❌");

        todoElement.classList.add("todo-item");
        todoElement.append(removeBtn)

        removeBtn.addEventListener("click", () => removeTodo());

        container.append(todoElement);
    })
}

render();



















