import './ScoreBoard.css'
function ScoreBoard(props) {

    return(
        <div className="score-board">
            <div className={`score-disc disc-${props.player1Color}`}></div>
            <div className="score-numbers">{props.player1Score} - {props.player2Score}</div>
            <div className={`score-disc disc-${props.player2Color}`}></div>

        </div>
    )
}
export default ScoreBoard;