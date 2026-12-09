import RangeSlider from "./RangeSlider.jsx";
import GameButton from "./GameButton.jsx";
import ColorPicker from "./ColorPicker.jsx";
import ModeToggle from "./ModeToggle.jsx";
import './GameSettings.css'

function GameSettings(props) {
    return (
        <div className="overlay">
            <div className="setup">
                <button className="close-btn" onClick={props.onClose}>x</button>
                <h2>Game Settings</h2>
                <div className="settings">
                    <ModeToggle vsComputer={props.vsComputer}
                                onChange={props.setVsComputer}/>

                    <div className="divider"></div>
                    <div className="section-title">Board size</div>

                    <div className="sliders">
                        <RangeSlider label="Rows"
                                     value={props.rows}
                                     min={4}
                                     max={10}
                                     onChange={props.setRows}/>
                        <RangeSlider label="Columns"
                                     value={props.columns}
                                     min={4}
                                     max={12}
                                     onChange={props.setColumns}/>
                    </div>

                    <div className="divider"></div>
                    <div className="section-title">Colors</div>

                    <ColorPicker label={props.vsComputer ? "Your color" : "Player 1"}
                                 color={props.player1Color}
                                 otherColor={props.player2Color}
                                 onChange={props.setPlayer1Color}
                                 hideOther={props.vsComputer}/>
                    {!props.vsComputer && (
                        <ColorPicker label="Player 2"
                                     color={props.player2Color}
                                     otherColor={props.player1Color}
                                     onChange={props.setPlayer2Color}/>)}

                </div>
                <GameButton text="Start" onClick={props.onStart}/>
            </div>
        </div>
    )
}

export default GameSettings;