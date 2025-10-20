import style from "./TipsItem.module.css"
import { useContext } from "react"
import { MyContext } from "../../App"
function TipsItem({children}) {
    const {setTip, tip} = useContext(MyContext)
    return (
        <div onClick={() => {
            setTip(Number(children))
            console.log(tip);
        }} className={`${style.tipsItem} ${tip == children ? style.tipsItem_active : ''}`}>
            {children}%
        </div>
    )
}

export default TipsItem
