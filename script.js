const noteContainer = document.querySelector(".notes-container");
const createbtn = document.querySelector(".btn");

function showNotes() {
    noteContainer.innerHTML = localStorage.getItem("notes") || "";
    attachNoteEvents(); 
}

function updateStorage() {
    localStorage.setItem("notes", noteContainer.innerHTML);
}

function attachNoteEvents() {
    const notes = document.querySelectorAll(".input-box");
    notes.forEach(note => {
        note.onkeyup = function () {
            updateStorage();
        };
        const img = note.querySelector("img");
        if (img) {
            img.addEventListener("click", () => {
                note.remove();
                updateStorage();
            });
        }
    });
}

createbtn.addEventListener("click", () => {
    let inputbox = document.createElement("p");
    let img = document.createElement("img");

    inputbox.className = "input-box";
    inputbox.setAttribute("contenteditable", "true");
    img.src = "delete.jpeg";
    img.alt = "Delete";

    inputbox.appendChild(img);
    noteContainer.appendChild(inputbox);

    attachNoteEvents(); 
    updateStorage();
});

showNotes();


document.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        event.preventDefault();
    }
});
