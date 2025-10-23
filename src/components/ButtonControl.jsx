import {useEffect, useRef} from 'react';

const ButtonControl = ({type, toggleTimer, resetTimer, isRunning}) => {
    const startButtonRef = useRef();
    useEffect(() => {
        if(startButtonRef.current){
            startButtonRef.current.focus();
        }
    });    
    return ( <>
        <button ref={type == 0 ? startButtonRef : null} onClick={type == 0 ? toggleTimer : resetTimer} className="mt-3 text-white me-1 cursor-pointer px-4 py-2 rounded" style={{
            backgroundColor: type == 0 ? 'green' : 'red'
        }} >
            {type == 0 ? (isRunning == true ? 'Pause' : 'Start') : 'Reset'}
        </button>
    </> );
}
 
export default ButtonControl;