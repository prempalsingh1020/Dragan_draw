

let todobtn = document.querySelector("button");

let todoSelection = document.querySelector(".todo");


// let progSection = document.querySelector(".progress");
// let doneSection =  document.querySelector(".done");

let stringValue = "to do list....."


todobtn.addEventListener("click",()=>{
  let superCard = document.createElement("div")  
  let card = document.createElement("p");

  card.className = "card";
  card.contentEditable = true;
  card.innerText = stringValue;
  superCard.appendChild(card);
  todoSelection.appendChild(superCard);


  //    click the card  and clear the content in the card  

  card.addEventListener("click",(e)=>{
    let currentCard = e.target;

    if(currentCard.innerText == stringValue){

      currentCard.innerText = "";

    }

    let id  = currentCard.getAttribute("data_id");

    if(currentCard.innerText != stringValue && id){
        clearTimeout(id);
    }

  });

    //          delete the card after the some time

  card.addEventListener("blur",(e)=>{
    let currentCard = e.target;
    let pElement = currentCard.parentElement;
    
    if(currentCard.innerText.trim() == ""){
    let id = setTimeout(()=>{
    pElement.remove();

    },3000);

    currentCard.setAttribute("data_id",id);

  }

  })

  let arr = ["todo","progress","done"];
  let select = document.createElement("select");
  select.className = "select";

  for(let t of arr){
  
    let option = document.createElement("option");

    option.innerText = t[0].toUpperCase()+t.slice(1).toLowerCase();
    option.value = t;
    select.append(option);

  }
  superCard.append(select);

  select.addEventListener("change",(e)=>{
    
    let v = e.target.value;
    let section = document.querySelector(`.${v}`);
    
    section.append(card);
  });

     
});






