import style from "./TotalAmount.module.css"
import { useContext } from "react"
import { MyContext } from "../../App"
function TotalAmount() {
    const {totalAmount} = useContext(MyContext)
    return (
        <div className={style.totalAmountBox}>
            <p className={style.totalAmountText}>Total<br/> <span className={style.totalAmountSpan}>/ person</span></p>
            <p className={style.totalAmountNumber}>${totalAmount}</p>
        </div>
    )
}

export default TotalAmount
