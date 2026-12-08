import './ModeToggle.css'
function ModeToggle(props) {
    return (
        <div className="mode-toggle">
            <button className={`mode-option ${!props.vsComputer ? "selected" : ""}`}
            onClick={() => props.onChange(false)}>
                2 Players
            </button>
            <button className={`mode-option ${props.vsComputer ? "selected" : ""}`}
                    onClick={() => props.onChange(true)}>
                Vs Computer
            </button>
        </div>
    )
}
export default ModeToggle