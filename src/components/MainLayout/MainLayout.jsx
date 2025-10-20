import Bill from "../Bill/Bill"
import TipsBox from "../TipsBox/TipsBox"
import NumberPeople from "../NumberPeople/NumberPeople"
import TipAmount from "../TipAmount/TipAmount"
import TotalAmount from "../TotalAmount/TotalAmount"
import Button from "../Button/Button"
import style from "./MainLayout.module.css"
function MainLayout() {
    return (
        <>
        <h1 className={style.title}>SPLI<br />TTER</h1>
        <div className={style.main}>
            <div className={style.mainLeft}>
                <Bill/>
                <TipsBox/>
                <NumberPeople/>
            </div>
            <div className={style.mainRight}>
                <TipAmount/>
                <TotalAmount/>
                <Button/>
            </div>
        </div>
        </>
    )
}

export default MainLayout
