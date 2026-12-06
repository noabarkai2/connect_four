import './GameSettings.css'
import COLORS from "./colors.js";
function GameSettings(props) {
    return (
        <div className="overlay">
            <div className="setup">
                <h2>Game Settings</h2>
                <div className="settings">
                        <label className="setting">
                            <span>Rows <b>{props.rows}</b></span>
                            <input type="range" min="4" max="10" value={props.rows}
                            onChange={(e)=>props.setRows(Number(e.target.value))} />
                            <div className="range-limits">
                                <small>4</small>
                                <small>10</small>
                            </div>
                        </label>
                        <label className="setting">
                            <span>Columns <b>{props.columns}</b></span>
                            <input type="range" min="4" max="12" value={props.columns}
                                   onChange={(e)=>props.setColumns(Number(e.target.value))} />
                            <div className="range-limits">
                                <small>4</small>
                                <small>12</small>
                            </div>
                        </label>
                        <div className="player-colors">
                            <span>Payer 1</span>
                            <div className="swatches">{
                                COLORS.map((name)=>(
                                    <button
                                    key={name}
                                    className={`swatch disc-${name} ${props.player1Color=== name? "selected": ""}`}
                                    disabled={props.player2Color=== name}
                                        onClick={()=>props.setPlayer1Color(name)}>
                                    </button>
                                ))
                            }</div>
                        </div>
                        <div className="player-colors">
                            <span>Player 2</span>
                            <div className="swatches">{
                                COLORS.map((name)=>(
                                    <button
                                    key={name}
                                    className={`swatch disc-${name} ${props.player2Color=== name? "selected": ""}`}
                                    disabled={props.player1Color=== name}
                                    onClick={()=>props.setPlayer2Color(name)}>
                                    </button>
                                ))
                            }</div>
                        </div>
                    </div>
                <button className="new-game-btn" onClick={props.onStart}>Start</button>
            </div>
        </div>
    )
}
export default GameSettings;