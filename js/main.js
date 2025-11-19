let para = document.querySelector("#para");
para.innerText = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo amet dolorum a culpa vel temporibus, nisi Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo amet dolorum a culpa vel temporibus, nisi Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo amet dolorum a culpa vel temporibus, nisi Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo amet dolorum a culpa vel temporibus, nisi Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo amet dolorum a culpa vel temporibus, nisi ";
para.style.fontSize = "1.5rem"
// for card
let stdName = ["Ali", "Hassan", "Asfand"];
let stdRoll = ["123", "456", "789"];

// Populated inputs
let nameInput = document.querySelector("#nameInput");
nameInput.value = stdName[2]; // Hassan

let rollInput = document.querySelector("#rollInput");
rollInput.value = stdRoll[1]; // 789

// Populated spans
let nameTag = document.querySelector("#name");
nameTag.innerText = stdName[2]; // Ali

let rollNO = document.querySelector("#rollNO");
rollNO.innerText = stdRoll[2]; // 789
