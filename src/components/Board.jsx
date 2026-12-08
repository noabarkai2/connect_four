import './Board.css'
function Board(props){
    return(
        <table className={`board ${props.locked ? "locked" : ""} ${props.hasWinner ? "has-winner" : ""}`}
               style={{borderSpacing:props.spacing}}>
            <tbody>
            {
                props.board.map((row, rowIndex)=>{
                    return (
                        <tr key={rowIndex}>
                            {row.map((cell, colIndex) => (
                                <td key={colIndex} >
                                    <button className={`cell disc-${cell.color} ${cell.isWinning ? "win": ""}`}
                                            style={{width:props.cellSize, height:props.cellSize}}
                                            onClick={() => props.onColumnClick(colIndex)}></button>
                                </td>
                            ))}
                        </tr>
                    )
                })
            }
            </tbody>
        </table>
    )
}
export default Board;