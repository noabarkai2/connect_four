import {useState, useEffect} from "react";
import './ConnectFourBoard.css'
import GameSettings  from "./GameSettings.jsx";

const MAX_CELL_SIZE = 60;
const CELL_SPACING = 14;
const SPACE_AROUND_BOARD = 300;
const SIDE_SPACE = 80;
const TURN_TIME = 10


function ConnectFourBoard(){
    const [rows, setRows] = useState(6);
    const [columns, setColumns] = useState(7);
    const[showSettings, setShowSettings] = useState(true);

    const createBoard = () => {
        const tempBoard = [];
        for (let i = 0; i < rows; i++) {
            const row = [];
            for (let j = 0; j < columns; j++) {
                row.push({color:"", isWinning:false});
            }
            tempBoard.push(row)
        }
        return tempBoard;

    };

    const [board, setBoard] = useState(createBoard);
    const [player, setPlayer] = useState("red");
    const [winner, setWinner] = useState(null);
    const [player1Color, setPlayer1Color] = useState("red");
    const [player2Color, setPlayer2Color] = useState("yellow");
    const [timeLeft, setTimeLeft] = useState(TURN_TIME);

    useEffect(()=>{
        if(winner || showSettings || isFull()) return;
        if(timeLeft === 0){
            setPlayer(player === player1Color? player2Color : player1Color)
            setTimeLeft(TURN_TIME);
            return;
        }
        const timer = setTimeout(()=>{
            setTimeLeft(timeLeft-1);
        },1000);

        return()=>clearTimeout(timer)
    }, [timeLeft, player, winner, showSettings])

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
        setPlayer(player === player1Color ? player2Color : player1Color)
        setTimeLeft(TURN_TIME);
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
    const startGame=()=>{
        setBoard(createBoard)
        setWinner(null)
        setPlayer(player1Color)
        setShowSettings(false);
        setTimeLeft(TURN_TIME);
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
    const cellSize = Math.min(
        MAX_CELL_SIZE, (window.innerHeight-SPACE_AROUND_BOARD)/ board.length - CELL_SPACING,
        (window.innerWidth-SIDE_SPACE)/board[0].length - CELL_SPACING)
    return (
        <main>
            <h1> Connect Four </h1>
            {
                winner ? (
                    <h2 className={`message ${winner}`}>
                        The winner is: {winner}
                    </h2>
                ) : isFull() ? (
                    <h2 className="message">It's a draw!</h2>
                ) : (
                    <div className={`turn turn-${player}`}>
                        <div key={player} className={`turn-disc disc-${player}`}></div>
                        <span>{player}'s turn</span>
                        <span className={`timer ${timeLeft <=3 ? "urgent" : ""}`}>{timeLeft}</span>
                    </div>
                )
            }
            {showSettings && (
                <GameSettings
                rows={rows}
                setRows={setRows}
                columns={columns}
                setColumns={setColumns}
                player1Color={player1Color}
                setPlayer1Color={setPlayer1Color}
                player2Color={player2Color}
                setPlayer2Color={setPlayer2Color}
                onStart={startGame}
            />)}

            <table className="board" style={{borderSpacing:CELL_SPACING}}>
                <tbody>
                    {
                        board.map((row, rowIndex)=>{
                            return (
                                <tr key={rowIndex}>
                                    {row.map((cell, colIndex) => (
                                        <td key={colIndex} >
                                            <button className={`cell disc-${cell.color} ${cell.isWinning ? "win": ""}`}
                                                    style={{width:cellSize, height:cellSize}}
                                                    onClick={() => handleClick(colIndex)}></button>
                                        </td>
                                    ))}
                                </tr>
                            )
                    })
                    }
                </tbody>
            </table>
            <button className="new-game-btn" onClick={()=>setShowSettings(true)}> new game</button>
        </main>
    )

}
 export default ConnectFourBoard;