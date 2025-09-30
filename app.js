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

//userreview------------------------------------------------------------------------------------
let index = 0;
const reviews = document.querySelectorAll('#userReviewCardContainer .review');

setInterval(() => {
  reviews.forEach((card, i) => {
    if (i === index) {
      card.style.opacity = '1';
      card.style.transform = 'translateX(0)';
    } else {
      card.style.opacity = '0';
      card.style.transform = 'translateX(-100%)';
    }
  });
  index = (index + 1) % reviews.length;
}, 5000);



//monlthy and annual price btn 

const monlthlyprice=document.querySelector("#monthlyprice")
const annualprice=document.querySelector("#annualprice")
const price=document.querySelectorAll("#price button")
const p1=document.querySelector("#p1")
const p2=document.querySelector("#p2")

price.forEach((btn)=>{
  btn.addEventListener("click",()=>{
    // let seletedbtnId=btn.getAttribute("id")
    price.forEach((b) => b.classList.remove("bg-secondary"));
     btn.classList.add("bg-secondary")
     if(btn.getAttribute("id")=="annualprice"){
      p1.innerText="$15"
      p2.innerText="$39"
      
}
else{
  p1.innerText="$19"
      p2.innerText="$49"

}
// console.log()
})
})



// faq btn
const faqbtn = document.querySelectorAll("#faqcontainer button");

faqbtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    const answer = btn.nextElementSibling; // select the <p> after button
    answer.classList.toggle("hidden");     // toggle hidden class
  });
});
