

let todobtn = document.querySelector("button");

let todoSelection = document.querySelector(".todo");


let progSection = document.querySelector(".peogress");
let doneSection =  document.querySelector(".done");

let stringValue = "to do list....."


todobtn.addEventListener("click",()=>{
    
  let card = document.createElement("p");
  card.className = "card";
  card.contentEditable = true;
  card.innerText = stringValue;
  todoSelection.appendChild(card);


  //    click the card  and clear the content in the card  

  card.addEventListener("click",(e)=>{
    let currentCard = e.target;

    if(currentCard.innerText == stringValue){

      currentCard.innerText = "";

    }

  });

    //          delete the card after the some time

  card.addEventListener("blur",(e)=>{
    let currentCard = e.target;
    
    let id;
    if(currentCard.innerText == ""){
   id = setTimeout(()=>{
    currentCard.remove();

    },3000)
  }

  //   cancalDelete function for the card

  function cancalDelete(){
    clearTimeout(id); 
  }

  });
     
card.addEventListener("click",(e)=>{
  let currentCard = e.target;
  if(currentCard.innerText == ""){
    cancalDelete()
  }
})








});