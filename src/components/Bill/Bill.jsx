import { useContext } from "react"
import { MyContext } from "../../App"
import style from "./Bill.module.css"

function Bill() {
    const {setBill, bill} = useContext(MyContext)
    return (
        <div className={style.billBox}>
            <p className={style.billText}>Bill</p>
            <div className={style.billInputBox}>
            <input value={bill} onChange={(e) => {
                setBill(Number(e.target.value))
                }}  className={style.billInput} type="number" placeholder="0" />
            </div>
        </div>
    )
}

export default Bill
