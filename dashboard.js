import {
saveCareerData
}
from "./firestore.js";

window.recommendCareer = function(){

let skills =
document.getElementById("skills")
.value
.toLowerCase();

let career = "";

if(
skills.includes("html") &&
skills.includes("css") &&
skills.includes("javascript")
){

career =
"Frontend Developer";

}

else if(
skills.includes("python")
){

career =
"Data Analyst";

}

else{

career =
"Software Developer";

}

document.getElementById("result")
.innerHTML =
career;

window.selectedCareer =
career;

}

window.saveCareer =
async function(){

let skills =
document.getElementById("skills").value;

await saveCareerData(
skills,
window.selectedCareer
);

alert("Saved Successfully");

}