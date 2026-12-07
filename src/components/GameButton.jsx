import './GameButton.css'
function GameButton(props) {
    return (
        <button className="new-game-btn"
                onClick={()=>props.onClick()}
                disabled={props.disabled}>
                {props.text}
        </button>
    )
}
export default GameButton;