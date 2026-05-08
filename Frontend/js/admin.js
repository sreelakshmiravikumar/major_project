async function addQuestion(){

const question = document.getElementById("question").value;

const category = document.getElementById("category").value;

await fetch("http://localhost:5000/api/admin/add-question",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
title:question,
category:category
})

});

alert("Question Added");

}