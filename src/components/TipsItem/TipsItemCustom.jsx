import style from "./TipsItem.module.css"
import { useContext } from "react"
import { MyContext } from "../../App"
function TipsItemCustom() {
    const {custom, setCustom} = useContext(MyContext)
    return (
        <input value={custom} onChange={(e) => {
            setCustom(Number(e.target.value))
        }} className={style.tipsItemCustom} type="number" placeholder="Custom"/>
    )
}

export default TipsItemCustom
