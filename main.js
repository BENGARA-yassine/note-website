// data
let data ;

const showFormBtn = document.querySelector("#showFormBtn");
const overlay = document.querySelector(".overlay");
const addNoteForm = document.querySelector(".form");
 
console.log(showFormBtn);




// show form
showFormBtn.addEventListener("click", () => {
  console.log("clicked");
  overlay.classList.add("showOverlay");
  addNoteForm.style.bottom = "0%";
});

// hide form

function hideForm() {
  overlay.classList.remove("showOverlay");
  addNoteForm.style.bottom = "-100%";
}
overlay.onclick = hideForm;

function addNote(text) {
  if (!text.trim()) return false;
  const newNote = {
    text: text,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  data.push(newNote);
  localStorage.clear()
  localStorage.setItem("localstoragedata", JSON.stringify(data))
  
  return true;
}

const addNoteBtn = document.querySelector("#addNoteBtn");
const textarea = document.querySelector("textarea");

addNoteBtn.addEventListener("click", () => {
  const text = textarea.value;
  const result = addNote(text);
  if (result) {
    afficherNotes(data);
    hideForm();
    textarea.value = "";
    
     
  }
});
 
const notesContainer = document.querySelector(".notes-container");

function afficherNotes(notes) {
  notesContainer.innerHTML = "";
  notes.forEach((note) => {
    const noteHtml = `<div class="note ${
      note.status === "pending" ? "note-pending" : "note-done"
    }">
          <p>${note.text}</p>
          <button></button>
          <span>${note.createdAt}</span>
        </div>`;
    notesContainer.innerHTML += noteHtml;
    valider()
    total_done_pending()
  });
}

// valider 
function valider(){
const innernote = document.querySelectorAll(".note-pending")
console.log(innernote)
innernote.forEach((element)=>{
const innerbtn = element.querySelector("button")

const innerspan = element.querySelector("p")
innerbtn.addEventListener("click",()=>{
 console.log(innerspan.textContent)
  
element.classList ="note note-done"
data.forEach((pendentnote)=>{
  if(pendentnote.text==innerspan.textContent){
    pendentnote.status = "note-done"
    localStorage.clear()
  localStorage.setItem("localstoragedata", JSON.stringify(data))
  }
})
total_done_pending()
})
})
}

//count all , done and pending
function total_done_pending(){
const allnote = document.querySelectorAll(".note").length
const donenote = document.querySelectorAll(".note-done").length
const pendingnote = document.querySelectorAll(".note-pending").length
const afficheall =document.querySelector(".btn-gray")
const affichedone =document.querySelector(".btn-green")
const affichepending =document.querySelector(".btn-yellow")
const afficheall2 =afficheall.querySelector("span")
const affichedone2 =affichedone.querySelector("span")
const affichepending2 =affichepending.querySelector("span")
afficheall2.textContent = allnote 
affichedone2.textContent = donenote 
affichepending2.textContent = pendingnote 
}
// filter
const input = document.querySelector(".search_input")
input.addEventListener("input",()=>{
  let inputtext=input.value.trim()
  
 let newnotesearch = data.filter(el => 
    el.text.toLowerCase().includes(inputtext)
  )
 
  afficherNotes(newnotesearch)
  
})
//local storage
  if(localStorage.localstoragedata != null){
data = JSON.parse(localStorage.localstoragedata)
afficherNotes(data)
}else{
  data = []
}
// reset localstorage 
 //localStorage.clear()

