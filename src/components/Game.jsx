import {useState, useEffect} from "react";
import './Game.css'
import GameSettings from "./GameSettings.jsx";
import ScoreBoard from "./ScoreBoard.jsx";
import GameButton from "./GameButton.jsx";
import Board from "./Board.jsx";
import FeaturesInfo from "./FeaturesInfo.jsx";

const MAX_CELL_SIZE = 70;
const CELL_SPACING = 14;
const SPACE_AROUND_BOARD = 350;
const SIDE_SPACE = 80;
const TURN_TIME = 20
const DROP_SPEED = 40;


function Game() {

    const [rows, setRows] = useState(6);
    const [columns, setColumns] = useState(7);
    const [showSettings, setShowSettings] = useState(false);
    const [vsComputer, setVsComputer] = useState(false);
    const [player1Color, setPlayer1Color] = useState("red");
    const [player2Color, setPlayer2Color] = useState("yellow");
    const [showInfo, setShowInfo] = useState(true);

    const createBoard = () => {
        const tempBoard = [];
        for (let i = 0; i < rows; i++) {
            const row = [];
            for (let j = 0; j < columns; j++) {
                row.push({color: "", isWinning: false});
            }
            tempBoard.push(row)
        }
        return tempBoard;

    };

    const [board, setBoard] = useState(createBoard);
    const [player, setPlayer] = useState("red");
    const [winner, setWinner] = useState(null);
    const [timeLeft, setTimeLeft] = useState(TURN_TIME);
    const [isDropping, setIsDropping] = useState(false);
    const [player1Score, setPlayer1Score] = useState(0);
    const [player2Score, setPlayer2Score] = useState(0);
    const [saveSettings, setSaveSettings] = useState(
        {rows, columns, player1Color, player2Color,vsComputer});

    const findRow = (board, collIndex) => {
        let rowIndex = -1;
        for (let r = board.length - 1; r >= 0; r--) {
            if (board[r][collIndex].color === "") {
                rowIndex = r
                break
            }
        }
        return rowIndex;
    }
    const isFull = (boardToCheck) => {
        for (let i = 0; i < boardToCheck.length; i++) {
            for (let j = 0; j < boardToCheck[i].length; j++) {
                if (boardToCheck[i][j].color === "") {
                    return false
                }
            }
        }
        return true
    }
    const checkWinner = (newBoard) => {
        //row
        for (let i = 0; i < newBoard.length; i++) {
            let count = 1;
            for (let j = 0; j < newBoard[i].length - 1; j++) {
                if (newBoard[i][j].color !== "" && newBoard[i][j].color === newBoard[i][j + 1].color) {
                    count++;
                    if (count === 4) {
                        for (let k = j - 2; k <= j + 1; k++) {
                            newBoard[i][k].isWinning = true;
                        }
                        return true;
                    }
                } else {
                    count = 1
                }
            }
        }
        //column
        for (let j = 0; j < newBoard[0].length; j++) {
            let count = 1;
            for (let i = 0; i < newBoard.length - 1; i++) {
                if (newBoard[i][j].color !== "" && newBoard[i][j].color === newBoard[i + 1][j].color) {
                    count++;
                    if (count === 4) {
                        for (let k = i - 2; k <= i + 1; k++) {
                            newBoard[k][j].isWinning = true;
                        }
                        return true;
                    }
                } else {
                    count = 1
                }
            }
        }
        //left diagonal
        for (let i = 0; i < newBoard.length - 3; i++) {
            for (let j = 3; j < newBoard[0].length; j++) {
                let currentLeftColor = newBoard[i][j].color;
                if (currentLeftColor === "") continue;
                if (newBoard[i + 1][j - 1].color === currentLeftColor &&
                    newBoard[i + 2][j - 2].color === currentLeftColor &&
                    newBoard[i + 3][j - 3].color === currentLeftColor) {
                    for (let k = 0; k <= 3; k++) {
                        newBoard[i + k][j - k].isWinning = true;
                    }
                    return true;
                }
            }
        }
        //right diagonal
        for (let i = 0; i < newBoard.length - 3; i++) {
            for (let j = 0; j < newBoard[0].length - 3; j++) {
                const currentRightColor = newBoard[i][j].color
                if (currentRightColor === "") continue;
                if (newBoard[i + 1][j + 1].color === currentRightColor &&
                    newBoard[i + 2][j + 2].color === currentRightColor &&
                    newBoard[i + 3][j + 3].color === currentRightColor) {
                    for (let k = 0; k <= 3; k++) {
                        newBoard[i + k][j + k].isWinning = true
                    }
                    return true
                }
            }
        }
        return false;
    }
    const startNewSetting = ()=>{
        setPlayer1Score(0);
        setPlayer2Score(0);
        startGame()
    }
    const openSettings = () => {
        setSaveSettings({rows, columns, player1Color, player2Color, vsComputer});
        setShowSettings(true)
    }
    const cancelSettings = () => {
        setRows(saveSettings.rows);
        setColumns(saveSettings.columns);
        setPlayer1Color(saveSettings.player1Color);
        setPlayer2Color(saveSettings.player2Color);
        setVsComputer(saveSettings.vsComputer);
        setShowSettings(false);
    }

    const startGame = () => {
        setBoard(createBoard)
        setWinner(null)
        setPlayer(player1Color)
        setShowSettings(false);
        setTimeLeft(TURN_TIME);
    }
    const handleClick = (collIndex) => {
        if (winner !== null || isDropping) return;
        const rowIndex = findRow(board, collIndex);
        if (rowIndex === -1) return;

        setIsDropping(true);
        dropDisc(board, 0, rowIndex, collIndex);
    }
    const dropDisc = (currentBoard, row, targetRow, col) => {
        const newBoard = [...currentBoard];
        if (row > 0) {
            newBoard[row - 1][col].color = ""
        }
        newBoard[row][col].color = player;
        if (row < targetRow) {
            setBoard(newBoard);
            setTimeout(() => dropDisc(newBoard, row + 1, targetRow, col), DROP_SPEED);
            return;
        }
        if (checkWinner(newBoard)) {
            setWinner(player);
            scoreCount(newBoard);
        } else if (isFull(newBoard)) {
            scoreCount(newBoard);
        }
        setBoard(newBoard);
        setPlayer(player === player1Color ? player2Color : player1Color);
        setTimeLeft(TURN_TIME);
        setIsDropping(false);
    }
    const scoreCount = (newBoard) => {
        let player1Count = 0;
        let player2Count = 0;
        for (let i = 0; i < newBoard.length; i++) {
            for (let j = 0; j < newBoard[i].length; j++) {
                if (newBoard[i][j].color === player1Color) {
                    player1Count++;
                } else if (newBoard[i][j].color === player2Color) {
                    player2Count++;
                }
            }
        }
        setPlayer1Score(player1Score + player1Count);
        setPlayer2Score(player2Score + player2Count)
    }

    const findWinningColumn = (boardToCheck, color) => {
        for (let col = 0; col < boardToCheck[0].length; col++) {
            const rowIndex = findRow(boardToCheck, col)
            if (rowIndex === -1) continue;
            const copy = boardToCheck.map(row => row.map(cell => ({...cell})))
            copy[rowIndex][col].color = color
            if (checkWinner(copy)) return col;
        }
        return -1;
    }
    const countWiningColumns = (boardToCheck, color) => {
        let count = 0;
        for (let col = 0; col < boardToCheck[0].length; col++) {
            const rowIndex = findRow(boardToCheck, col)
            if (rowIndex === -1) continue;
            const copy = boardToCheck.map(row => row.map(cell => ({...cell})))
            copy[rowIndex][col].color = color
            if (checkWinner(copy)) count++;
        }
        return count;
    }
    const countNeighbors = (board, row, col, color) =>{
        let count = 0;
        for (let dr = -1; dr <1 ; dr++) {
            for (let dc = -1; dc < 1; dc++) {
                if(dr === 0 && dc === 0) continue;
                const r = row + dr;
                const c = col + dc;
                if(r < 0 || r >= board.length || c < 0 || c <= board[0].length) continue;
                if(board[r][c].color === color) count++;
            }
        }
        return count;
    }
    const chooseColumnComputer = () => {
        const cols = board[0].length

        const winCol = findWinningColumn(board, player2Color);
        if (winCol !== -1) return winCol;

        const blockCol = findWinningColumn(board, player1Color);
        if (blockCol !== -1) return blockCol;

        // בדיקת איום כפול- אם השחקן ישים בעמודה מסויימת האם יהיה לו 2 אופציות לנצח או יותר
        for (let col = 0; col < cols ; col++) {
           const rowIndex = findRow(board, col);
           if (rowIndex === -1) continue;
           const afterHuman = board.map(r=>r.map(cell => ({...cell})))
            afterHuman[rowIndex][col].color = player1Color;
           if(countWiningColumns(afterHuman, player1Color) >= 2) {
               const afterMove = board.map(r=>r.map(cell => ({...cell})));
               afterMove[rowIndex][col].color = player2Color;
               if(findWinningColumn(afterMove, player1Color) === -1)return col;
           }
        }
        let bestCol = -1;
        let bestScore = -1;
        const middleCol = Math.floor(cols / 2);

        for (let col = 0; col <cols ; col++) {
            const row = findRow(board, col);
            if(row === -1) continue;
            // אם המהלך מסוכן כלומר אם המחשב ישים במקום הזה אז בתור הבא
            // השחקן יכול  לנצח אז מדלגים על בחירת העמודה הזו
            const afterMove = board.map(r=> r.map(cell => ({...cell})));
            afterMove[row][col].color = player2Color;
            if(findWinningColumn(afterMove, player1Color) !== -1) {
                console.log("Dangerous colum, skipping:" , col+1);
                continue;
            }

            const score = countNeighbors(board, row, col, player2Color);

            if(score > bestScore){
                bestScore = score;
                bestCol = col;
            }else if(score === bestScore &&
                Math.abs(col-middleCol) < Math.abs(bestCol - middleCol)){
                bestCol = col;
            }
        }
        if(bestCol !== -1) return  bestCol;

        const availableColumns = [];
        for (let col = 0; col < cols; col++) {
            if (board[0][col].color === "") {
                availableColumns.push(col);
            }
        }
        const chosenIndex = Math.floor(Math.random() * availableColumns.length);
        return availableColumns[chosenIndex];
    }


    useEffect(() => {
        if (winner || showSettings || showInfo || isDropping || isFull(board)) return;
        if (timeLeft === 0) {
            setPlayer(player === player1Color ? player2Color : player1Color)
            setTimeLeft(TURN_TIME);
            return;
        }
        const timer = setTimeout(() => {
            setTimeLeft(timeLeft - 1);
        }, 1000);

        return () => clearTimeout(timer)
    }, [timeLeft, player, winner, showSettings, showInfo, isDropping])
    useEffect(() => {
        if (!vsComputer || player !== player2Color || winner !== null ||
            isFull(board) || isDropping || showSettings || showInfo) return;
        const timer = setTimeout(() => {
            const chosenCol = chooseColumnComputer()
            handleClick(chosenCol)
        }, 3000);
        return () => clearTimeout(timer)
    }, [player, vsComputer, winner, isDropping, showSettings, showInfo])


    const cellSize = Math.min(
        MAX_CELL_SIZE,
        (window.innerHeight - SPACE_AROUND_BOARD) / board.length - CELL_SPACING,
        (window.innerWidth - SIDE_SPACE) / board[0].length - CELL_SPACING)
    const isComputerTurn = vsComputer && player === player2Color;
    const computerWon = vsComputer && winner === player2Color;
    return (
        <main>
            <h1> Connect Four </h1>
            {
                winner ? (
                    <h2 className={`message ${winner}`}>
                        {vsComputer ? (computerWon ? "Computer wins!" : "You win!") :
                            `The winner is: ${winner}`}
                    </h2>
                ) : isFull(board) ? (
                    <h2 className="message">It's a draw!</h2>
                ) : (
                    <div className={`turn turn-${player}`}>
                        <div key={player} className={`turn-disc disc-${player}`}></div>
                        <span>{isComputerTurn ? "Computer is thinking... " :
                            vsComputer ? "Your turn" :`${player}'s turn`}</span>
                        <span className={`timer ${timeLeft <= 3 ? "urgent" : ""}`}>{timeLeft}</span>
                    </div>
                )
            }
            {showInfo && <FeaturesInfo
                onClose={()=> setShowInfo(false)}
                onOpenSettings={()=>{
                    setShowInfo(false);
                    openSettings();
                }}/>
            }
            {showSettings && !showInfo && (
                <GameSettings
                    rows={rows}
                    setRows={setRows}
                    columns={columns}
                    setColumns={setColumns}
                    player1Color={player1Color}
                    setPlayer1Color={setPlayer1Color}
                    player2Color={player2Color}
                    setPlayer2Color={setPlayer2Color}
                    vsComputer={vsComputer}
                    setVsComputer={setVsComputer}
                    onStart={startNewSetting}
                    onClose={cancelSettings}
                />)}
            <ScoreBoard
                player1Color={player1Color}
                player2Color={player2Color}
                player1Score={player1Score}
                player2Score={player2Score}
            />
            <Board board={board}
                   cellSize={cellSize}
                   spacing={CELL_SPACING}
                   onColumnClick={handleClick}
                   locked={winner !== null || isFull(board) || isComputerTurn}
                   hasWinner={winner !== null}
            />
            <div className="buttons">
            <GameButton text="Restart"
                        onClick={startGame}/>

            <GameButton text="Settings"
                        onClick={openSettings}
                        disabled={isDropping}
                        secondary={true}/>
            <GameButton text="?" onClick={()=> setShowInfo(true)} secondary/>

        </div>
        </main>
    )

}

export default Game;