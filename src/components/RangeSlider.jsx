import './RangeSlider.css'
function RangeSlider(props) {
    return (
        <label className="setting">
            <span>{props.label} <b>{props.value}</b></span>
            <input type="range"
                   min={props.min}
                   max={props.max}
                   value={props.value}
                   onChange={(e)=>props.onChange(Number(e.target.value))} />
            <div className="range-limits">
                <small>{props.min}</small>
                <small>{props.max}</small>
            </div>
        </label>
    )
}
export default RangeSlider;