import ButtonControl from "./ButtonControl";
const TimerControls = ({setTime, toggleTimer, resetTimer, isRunning}) => {
    
    
    return ( <>
        <ButtonControl type={0} setTime={setTime} toggleTimer={toggleTimer} resetTimer={resetTimer} isRunning={isRunning} />
        <ButtonControl type={1} setTime={setTime} toggleTimer={toggleTimer} resetTimer={resetTimer} isRunning={isRunning} />
    </> );
}
 
export default TimerControls;