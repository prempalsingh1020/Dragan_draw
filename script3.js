

let todobtn = document.querySelector("button");

let todoSelection = document.querySelector(".todo");


// let progSection = document.querySelector(".progress");
// let doneSection =  document.querySelector(".done");

let stringValue = "to do list....."
let count = 0;


todobtn.addEventListener("click",()=>{
//   let superCard = document.createElement("div")  
  let card = document.createElement("div");

  card.className = "card";
  card.id = "card"+(++count)
  card.contentEditable = true;
  card.innerText = stringValue;
  card.draggable=true;

//   superCard.appendChild(card);
  todoSelection.appendChild(card);


  //    click the card  and clear the content in the card  

  card.addEventListener("click",(e)=>{
    // let currentCard = e.target;

    if(card.innerText == stringValue){

      card.innerText = "";
    }
  });

  card.addEventListener("click",()=>{
    
     let id  = card.getAttribute("data_id");

    if(card.innerText != stringValue && id){
        clearTimeout(id);
    }

  })

    //          delete the card after the some time

  card.addEventListener("blur",(e)=>{
   
    
    if(card.innerText.trim() == ""){
    let id = setTimeout(()=>{
    card.remove();

    },3000);

    card.setAttribute("data_id",id);

  }

  })

//   drag and drop event type 1 

// dragstart , dragend

card.addEventListener("dragstart",(e)=>{
console.log("drag has stared");


e.dataTransfer.setData("text",card.id);
card.style.opacity = 0.5;
});


card.addEventListener("dragend",()=>{
    console.log("drag has end");
   card.style.opacity = 1; 
});
//  drag and drop event type 2:    // they are apply on the floor

let dragEvent = ["dragover","dragenter","drop"];

let columns = document.querySelectorAll(".column");

for(let de of dragEvent){

    for(let col of columns){
      col.addEventListener(de,(e)=>{
        e.preventDefault();
        // if(de != "dragover"){
        // console.log("current card fired is ",de);
        // }

        if(de == "drop"){
            let id0cardDropped = e.dataTransfer.getData("text");
            let cardDropped = document.getElementById(id0cardDropped);
            col.append(cardDropped)
        }

      });
    }
     
}



     
});






