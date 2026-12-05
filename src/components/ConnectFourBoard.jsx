import {useState} from "react";
import './ConnectFourBoard.css'

function ConnectFourBoard(){
    const createBoard = () => {
        const tempBoard = [];
        for (let i = 0; i < 6; i++) {
            const row = [];
            for (let j = 0; j < 7; j++) {
                row.push({color:"", isWinning:false});
            }
            tempBoard.push(row)
        }
        return tempBoard;

    };

    const [board, setBoard] = useState(createBoard);
    const [player, setPlayer] = useState("red");
    const [winner, setWinner] = useState(null);

    const handleClick = (collIndex) =>{
        console.log("click", collIndex, winner, board)
        if(winner !== null ) return;
        let rowIndex = -1;
        for(let r = board.length-1; r >= 0; r--){
            if(board[r][collIndex].color === "" ){
                rowIndex = r
                break
            }
        }
        if(rowIndex === -1) return;

        const newBoard = [...board];
        newBoard[rowIndex][collIndex].color  = player

        if(checkWinner(newBoard)){
            setWinner(player)
        }
        setPlayer(player === "red"?"yellow":"red")
        setBoard(newBoard)
        }
        const checkWinner = (newBoard) => {
            //row
            for (let i = 0; i < newBoard.length; i++) {
                let count = 1;
                for (let j = 0; j < newBoard[i].length-1; j++) {
                    if(newBoard[i][j].color!==""&& newBoard[i][j].color === newBoard[i][j+1].color){
                        count++;
                        if(count === 4){
                            for (let k = j-2; k <= j+1; k++) {
                                newBoard[i][k].isWinning = true;
                            }
                            return true;
                            }
                    }else{
                        count = 1
                    }
                }
            }
            //column
            for (let j = 0; j < newBoard[0].length; j++) {
                let count = 1;
                for (let i = 0; i < newBoard.length-1; i++) {
                    if(newBoard[i][j].color!==""&& newBoard[i][j].color === newBoard[i+1][j].color){
                        count++;
                        if(count === 4){
                            for (let k = i-2; k <= i+1; k++) {
                                newBoard[k][j].isWinning = true;
                            }
                            return true;
                        }
                    }else{
                        count = 1
                    }
                }
            }
            //left diagonal
            for (let i = 0; i < newBoard.length-3; i++) {
                for (let j = 3; j < newBoard[0].length; j++) {
                    let currentLeftColor = newBoard[i][j].color;
                    if(currentLeftColor === "") continue;
                    if(newBoard[i+1][j-1].color === currentLeftColor &&
                        newBoard[i+2][j-2].color === currentLeftColor &&
                        newBoard[i+3][j-3].color === currentLeftColor){
                        for (let k = 0; k <= 3; k++) {
                            newBoard[i+k][j-k].isWinning = true;
                        }
                        return true;
                    }
                }
            }
            //right diagonal
            for (let i = 0; i < newBoard.length-3; i++) {
                for (let j = 0; j < newBoard[0].length-3; j++) {
                    const currentRightColor = newBoard[i][j].color
                    if(currentRightColor === "") continue;
                    if(newBoard[i+1][j+1].color === currentRightColor &&
                    newBoard[i+2][j+2].color === currentRightColor &&
                    newBoard[i+3][j+3].color === currentRightColor){
                        for (let k = 0; k <= 3; k++) {
                            newBoard[i+k][j+k].isWinning = true
                        }
                        return true
                    }
                }
            }
            return false;
    }
    const newGame=()=>{
        setBoard(createBoard)
        setWinner(null)
        setPlayer("red")
    }
    const isFull=()=>{
        for (let i = 0; i < board.length; i++) {
            for (let j = 0; j < board[i].length; j++) {
                if(board[i][j].color === ""){
                    return false
                }
            }
        }
        return true
    }
    return (
        <main>
            <div className="message">
            {
                winner === null?
                    <>
                        {
                            isFull()&&<h2>is draw</h2>
                        }
                    </>
                    :
                    <h2 style={{color:winner}}> The winner is: {winner}</h2>
            }
            </div>
        <table className="board">
            <tbody>
                {
                    board.map((row, rowIndex)=>{
                        return (
                            <tr key={rowIndex}>
                                {row.map((cell, colIndex) => (
                                    <td key={colIndex} >
                                        <button className="cell" onClick={() => handleClick(colIndex)}
                                                style={{backgroundColor:cell.color,
                                                    boxShadow: cell.isWinning && "0 0 0 4px green"}}></button>
                                    </td>
                                ))}
                            </tr>
                        )
                })
                }
            </tbody>
        </table>
            <button className="new-game-btn" onClick={newGame}> new game</button>
        </main>
    )

}
 export default ConnectFourBoard;