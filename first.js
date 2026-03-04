let boxes=document.querySelectorAll(".box");

let reset=document.querySelector(".reset");
let newgamebtn=document.querySelector("#newb");
let msg=document.querySelector("#msg");
let msgcontainer=document.querySelector(".msg-container");

let turn0 = true;
const winpatterns=[
   [ 0,1,2],
   [0,3,6],
   [0,4,8],
   [3,4,5],
   [6,7,8],
   [1,4,7],
  [2,5,8],
  [2,4,6],
];

boxes.forEach( box => {
  box.addEventListener("click",() =>{
  
  if(turn0){
    box.innerText="x";
    turn0=false;
  }
  else{
    box.innerText="0";
    turn0=true;
  }
  box.disabled=true;
  checkwinner();
  });
  
});
const resetgame = ()=>{
  turn0=true;
  enableBoxes();
  msgcontainer.classList.add("hide");

};

 const disableBoxes =()=>{
    for(let box of boxes){
      box.disabled=true;
    }
 };
 
 const enableBoxes =()=>{
  for(let box of boxes){
    box.disabled=false;
    box.innerText="";
  }
};
  const showwinner = (winner)=> {
    // msg.innerText='congratulations,game winner  ';
    msgcontainer.classList.remove("hide");
 

  };
const checkwinner = () =>{
  for(let pattern of winpatterns){
   
   let pos1val= boxes[pattern[0]].innerText;
   let pos2val=boxes[pattern[1]].innerText;
   let pos3val=boxes[pattern[2]].innerText;

   if (pos1val !=""&& pos2val != "" && pos3val !=""){
    if(pos1val===pos2val && pos2val===pos3val){
      console.log("winner",pos1val);
      
      
      showwinner(pos1val);
      disableBoxes();
      msg.innerText='congratulations,game win ';


    }
   }

  }
};

newgamebtn.addEventListener("click",resetgame);
reset.addEventListener("click",resetgame);
