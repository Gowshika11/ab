import { auth }
from "./firebase-config.js";

import {
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
signOut
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

window.register = async function(){

let email =
document.getElementById("email").value;

let password =
document.getElementById("password").value;

try{

await createUserWithEmailAndPassword(
auth,
email,
password
);

alert("Registration Successful");

window.location =
"index.html";

}
catch(error){

alert(error.message);

}

}

window.login = async function(){

let email =
document.getElementById("email").value;

let password =
document.getElementById("password").value;

try{

await signInWithEmailAndPassword(
auth,
email,
password
);

window.location =
"dashboard.html";

}
catch(error){

alert(error.message);

}

}

window.logout = async function(){

await signOut(auth);

window.location =
"index.html";

}