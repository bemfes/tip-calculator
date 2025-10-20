import { useContext } from "react"
import { MyContext } from "../../App"
import style from "./NumberPeople.module.css"
function NumberPeople() {
    const {people, setPeople} = useContext(MyContext)
    return (
        <div>
            <p className={style.peopleText}>Number of People</p>
            <div className={style.peopleInputBox}>
            <input value={people} onInput={(e) => {
                setPeople(Number(e.target.value))
            }} className={style.peopleInput} type="number" placeholder="0"/>
            </div>
        </div>
    )
}

export default NumberPeople
