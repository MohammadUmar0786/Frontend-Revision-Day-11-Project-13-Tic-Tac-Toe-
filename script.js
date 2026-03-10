// Initial move
let turn = "O";

// Initial total_turn
let total_turn = 0;

// Winning conditions
let winner_Arr = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]];

// Array to calculate result
const board_Arr = new Array(9).fill('E');
// [E,E,E,E,E,E,E,E,E]

// board access
const board = document.querySelector('.board');

// Access result element
const result = document.getElementById('result');

// CheckWinnner fn
function CheckWinner(){
    // for of loop to iterate on an array
    for(let [index0,index1,index2] of winner_Arr)  // [index0, index1, index2] => Destructured arr => [index]
    {   
        if(board_Arr[index0]!="E" && board_Arr[index0]===board_Arr[index1] && board_Arr[index1]===board_Arr[index2]){
              return 1; // true (won the game)
        }
    }        
        return 0;  // false (loose the game)
}

// TicTacToe click handler fn
function TicTacToe(e){

const element = e.target;

// prevent clicking filled cell
if(board_Arr[element.id] !== "E") return;


if(turn==="O"){
    element.innerHTML = "O";
    board_Arr[element.id] = "O";
    if(CheckWinner()){

        // Result
        result.innerHTML = "Winner is 'O'";
        board.removeEventListener('click', TicTacToe);
        return;
    }
    turn = "X";
    total_turn++;
}else{
    element.innerHTML = "X";
    board_Arr[element.id] = "X";
    if(CheckWinner()){

        // Result
        result.innerHTML = "Winner is 'X'";
        board.removeEventListener('click', TicTacToe);
        return;
    }
    turn = "O";
    total_turn++;
}  

// Match draw

if(total_turn == 9){
    result.innerHTML = "Match is draw";
}
}

board.addEventListener('click',TicTacToe);

// Restart button
const button = document.querySelector('button');
button.addEventListener('click',()=>{
    
    // clear UI cells element
    const cells = document.querySelectorAll('.cell');
    cells.forEach(cell => {
        cell.innerHTML = "";
    })

    // reset board array
    for(let i=0; i<9; i++){
        board_Arr[i] = "E";
    }

     // clear result
    result.innerHTML = "";
    
    // reset turn & total turn
    turn = "O";
    total_turn = 0;
    
    // Listen again 
    board.addEventListener('click',TicTacToe);

});





