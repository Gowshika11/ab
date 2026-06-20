import { db }
from "./firebase-config.js";

import {
collection,
addDoc,
getDocs
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export async function saveCareerData(
skills,
career
){

await addDoc(
collection(db,"careers"),
{
skills,
career,
createdAt:new Date()
}
);

}

export async function getCareerData(){

const snapshot =
await getDocs(
collection(db,"careers")
);

let data = [];

snapshot.forEach(doc=>{

data.push(doc.data());

});

return data;

}