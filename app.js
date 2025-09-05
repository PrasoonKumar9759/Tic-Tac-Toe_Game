let boxes = document.querySelectorAll('.box');
let resetbtn = document.querySelector('#reset');
let newgame=document.querySelector('#newgame');
let msg=document.querySelector('.msg');
let msgContainer=document.querySelector('.msg-conatainer');

let turnO = true;//player o,x

const win_patterns = [[0, 1, 2], [0, 3, 6], [0, 4, 8], [1, 4, 7], [2, 5, 8], [2, 4, 6], [3, 4, 5], [6, 7, 8]];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("box was clicked");
        if (turnO) {
            box.innerText = "X";
            turnO = false;
        } else {
            box.innerText = "O";
            turnO = true;
        }
        box.disabled = true;
        if(checkWinner()){
            
            return;
        }
    });
});



const showWinner=(mem)=>{
    disable();
    msg.innerText=`Congratulations!! winner is ${mem}`;
    msgContainer.classList.remove('hide');
}

const checkWinner = () => {

    for (let patt of win_patterns) {
        // console.log(patt[0], patt[1], patt[2]);

        let pos1=boxes[patt[0]].innerText;
        let pos2=boxes[patt[1]].innerText;
        let pos3=boxes[patt[2]].innerText;
        if(pos1!=="" && pos2!=="" && pos3!==""){
            if(pos1===pos2 && pos2===pos3){
                showWinner(pos1);
                return true;
            }
        }

    }
}

const disable=()=>{
    boxes.forEach((box) => {

        box.disabled = true;;
    })
}


resetbtn.addEventListener("click", () => {
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
    })
});
 
newgame.addEventListener("click",()=>{
       boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
    })
})

