let div=document.querySelector("div");

div.addEventListner("click",function(event){
    event.stopPropogation();
    console.log("div was clicked");
})