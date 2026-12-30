let div=document.querySelector("div");

div.addEventListner("click",function(event){
    event.stopPropogation();
    console.log("div was clicked");
})


//CALL STACK

function naam(){
    console.log("harsh");
}


naam();

// JS IN SINGLE THREAD ALSO ITS ASYNCHRONOUS NATURE
// both timeout will happen together even though in js 
//only one thing happens at a time(single thread) ie. browser does this
// browser waits and puts the function on top of call stack after time is over

setTimeout(()=>{
    console.log("hello...");
},2000);

setTimeout(function(){
    console.log("bye...");
},2000);

console.log("did not wait for timeout");
