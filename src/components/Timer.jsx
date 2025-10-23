import {useRef, useState, useEffect} from 'react';
import TimerDisplay from './TimerDisplay';
import TimerControls from './TimerControls';
const Timer = () => {

    const timerRef = useRef(null);
    const [time, setTime] = useState(() => {
      if(localStorage.getItem('time')){
        return Number(localStorage.getItem('time'));
      }
      return 0;
    });
    const [isRunning, setIsRunning] = useState(false);
    useEffect(() => {
      localStorage.setItem('time', time);
    }, [time]);
    const toggleTimer = () => {
        setIsRunning(!isRunning);
        if(isRunning == false){
        timerRef.current = setInterval(() => {
            setTime((prevState) => prevState + 1);
        }, 1000);
        }
        else{
        clearInterval(timerRef.current);
        timerRef.current = null;
        }
    }
    const resetTimer = () => {
        clearInterval(timerRef.current);
        setIsRunning(false);
        setTime(0);
        timerRef.current = null;
        localStorage.removeItem('time');
    } 
    return ( <div className="max-w-md mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow-lg text-center">
      <TimerDisplay time={time} />
      <TimerControls time={time} setTime={setTime} toggleTimer={toggleTimer} resetTimer={resetTimer} isRunning={isRunning}  />
    </div> );
}
 
export default Timer;