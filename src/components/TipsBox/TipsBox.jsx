import TipsItem from "../TipsItem/TipsItem"
import TipsItemCustom from "../TipsItem/TipsItemCustom"
import style from './TipsBox.module.css'
function TipsBox() {
    return (
        <div>
            <p className={style.tipsText}>Select Tip %</p>
            <div className={style.tipsBox}>
                <TipsItem>5</TipsItem>
                <TipsItem>10</TipsItem>
                <TipsItem>15</TipsItem>
                <TipsItem>25</TipsItem>
                <TipsItem>50</TipsItem>
                <TipsItemCustom/>
                </div>
        </div>
    )
}

export default TipsBox
