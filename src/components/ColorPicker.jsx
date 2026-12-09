import COLORS from "./colors.js";
import './ColorPicker.css'
function ColorPicker(props) {
    return(
        <div className="player-colors">
            <span>{props.label}</span>
            <div className="swatches">{
                COLORS.filter(name=>!(props.hideOther && name === props.otherColor)).map((name)=>(
                    <button
                        key={name}
                        className={`swatch disc-${name} ${props.color === name? "selected": ""}`}
                        disabled={props.otherColor === name}
                        onClick={()=>props.onChange(name)}>
                    </button>
                ))
            }</div>
        </div>
    )
}
export default ColorPicker;