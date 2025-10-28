let btn=document.getElementById("btn1")
let menu=document.getElementById("mainu")


btn.addEventListener("click",function(){
    menu.classList.toggle("open")
    

})
function closemenu(){
menu.classList.remove("open")

}
let link0=document.getElementById("bt")
link0.addEventListener("click",function(){
    closemenu()
})
let link1=document.getElementById("bt2")
link1.addEventListener("click",function(){
    closemenu()
})
let link2=document.getElementById("bt3")
link2.addEventListener("click",function(){
    closemenu()
})
let link3=document.getElementById("bt4")
link3.addEventListener("click",function(){
    closemenu()
})