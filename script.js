let notes = JSON.parse(localStorage.getItem("notes")) || [];

function format(command){
    document.execCommand(command,false,null);
}

function setColor(color){
    document.execCommand("foreColor",false,color);
}

function addNote(){
    let content = document.getElementById("noteInput").innerHTML;

    if(content.trim()===""){
        alert("Write something!");
        return;
    }

    notes.push(content);
    localStorage.setItem("notes",JSON.stringify(notes));

    document.getElementById("noteInput").innerHTML="";
    displayNotes();
}

function deleteNote(index){
    notes.splice(index,1);
    localStorage.setItem("notes",JSON.stringify(notes));
    displayNotes();
}

function editNote(index){
    document.getElementById("noteInput").innerHTML = notes[index];
    deleteNote(index);
}

function displayNotes(){
    let container = document.getElementById("notesContainer");
    container.innerHTML="";

    notes.forEach((note,index)=>{
        container.innerHTML += `
        <div class="note-card">
            <div class="note-actions">
                <button class="edit-btn" onclick="editNote(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteNote(${index})">Delete</button>
            </div>
            ${note}
        </div>
        `;
    });
}

window.onload = displayNotes;