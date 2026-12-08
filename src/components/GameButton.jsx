import './GameButton.css'
function GameButton(props) {
    return (
        <button className={`new-game-btn ${props.secondary ? "secondary" : ""}`}
                onClick={()=>props.onClick()}
                disabled={props.disabled}>
                {props.text}
        </button>
    )
}
export default GameButton;