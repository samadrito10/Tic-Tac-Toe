let boxes=document.querySelectorAll(".buttonn");

let submit=document.querySelector("#rest");
let msgContainer=document.querySelector(".msg-container");
let newGameBtn=document.querySelector("#new-button");
let msg=document.querySelector("#msg");

submit.addEventListener("click",()=>{
    console.log("submitted");
});
const wincase=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

let turn0=true;
let count =0;

boxes.forEach((buttonn)=>{
    buttonn.addEventListener("click",()=>{
       if(turn0){
        buttonn.innerText="O";
        buttonn.style.color="pink";
        turn0=false;
       }
       else{
        buttonn.innerText="X";
        buttonn.style.color="white";
        turn0=true;
       }
       buttonn.disabled=true;
       count++;
       checkWinner();
    });
});
const resetGame=()=>{
    turn0=true;
    count=0;
    enableBoxes();
    msgContainer.classList.add("hide");
}

const enableBoxes=()=>{
    for(let box of boxes){
      box.disabled=false;
      box.innerText="";
    }
}
const disableBoxes=()=>{
    for(let box of boxes){
      box.disabled=true;
    }
}
const showWinner=(winner)=>{
    msg.innerText=`the winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}

const checkWinner= () => {
    for(let pattern of wincase){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val=boxes[pattern[2]].innerText;

    if(pos1Val != ""&& pos2Val != "" && pos3Val !="" ){
        if(pos1Val === pos2Val && pos2Val === pos3Val){
            console.log("Winner",pos1Val);
            showWinner(pos1Val);
        }
    }
}
}
newGameBtn.addEventListener("click", resetGame);
submit.addEventListener("click", resetGame);
