import { useContext } from "react"
import { MyContext } from "../../App"
import style from "./TipAmount.module.css"
function TipAmount() {
    const {bill, tip, people, tipAmount, setTipAmount} = useContext(MyContext)
    
    return (
        <div className={style.tipAmountBox}>
            <p className={style.tipAmountText}>Tip Amount <br/> <span className={style.tipAmountSpan}>/ person</span></p>
            <p className={style.tipAmountNumber}>${tipAmount}</p>
        </div>
    )
}

export default TipAmount
