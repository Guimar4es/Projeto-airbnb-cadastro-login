async function cadastrar(){

const nome = document.getElementById("nome").value
const email = document.getElementById("email").value
const senha = document.getElementById("senha").value

const resposta = await fetch("http://localhost:5000/cadastro",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify({
nome:nome,
email:email,
senha:senha
})

})

const dados = await resposta.json()

alert(dados.mensagem)

}



async function login(){

const email = document.getElementById("email").value
const senha = document.getElementById("senha").value

const resposta = await fetch("http://localhost:5000/login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify({
email:email,
senha:senha
})

})

const dados = await resposta.json()

if(resposta.status == 200){

alert("Login realizado")

window.location.href = "home.html"

}else{

alert(dados.mensagem)

}

}