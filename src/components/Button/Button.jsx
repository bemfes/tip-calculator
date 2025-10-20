import style from "./Button.module.css"
import { useContext } from "react"
import { MyContext } from "../../App"
function Button() {
    const {tipAmount, totalAmount, reset} = useContext(MyContext)
    return (
        <>
        <button onClick={() => {
            reset()
        }} disabled={tipAmount > 0 && totalAmount > 0 ? false : true} className={style.btn}>
            RESET
        </button>
        
       </> 
    )
}

export default Button
