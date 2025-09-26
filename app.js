const menu=document.querySelector("#menu")
const togglemenu=document.querySelector("#togglemenu")
const smallerScreenNavBar=document.querySelector("#smallerScreenNavBar")

menu.addEventListener("click",()=>{
    menu.classList.toggle("hidden")
    togglemenu.classList.toggle("hidden")
     smallerScreenNavBar.classList.toggle("hidden")



})
togglemenu.addEventListener("click",()=>{
     togglemenu.classList.toggle("hidden")
     menu.classList.toggle("hidden")
     smallerScreenNavBar.classList.toggle("hidden")




})