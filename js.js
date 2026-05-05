function formContact(event){
    event.preventDefault()

let firstName =document.getElementById("firstName").value
let lastName =document.getElementById("lastName").value
let email =document.getElementById("email").value
let coment =document.getElementById("coment").value
let alert =document.getElementById("alert")
alert.style.display="block"
alert.textContent="Thank You"+firstName+""+lastName+"."


}