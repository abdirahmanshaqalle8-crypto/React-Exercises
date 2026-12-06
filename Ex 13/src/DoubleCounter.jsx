import { useReducer } from "react";

const initialState = {  counterA: 0,  counterB: 0,};

const experimentReducer = (state, action) => {

    switch (action.type) {
        case 'incrementA':
            return { ...state, counterA: state.counterA + 1 };
        case 'decrementA':
            return { ...state, counterA: state.counterA - 1 };
        case 'incrementB':
            return { ...state, counterB: state.counterB + 1 };
        case 'decrementB':
            return { ...state, counterB: state.counterB - 1 };
        case 'reset':
            return { ...state, counterA: 0, counterB: 0 };
        default:
            return state;
    }
}


const DoubleCounter = () => {
    const [state, dispatch] = useReducer(experimentReducer, initialState);

    return (
    <div>
       <h1>Double Counter</h1> 
        <div>
            <h2>Counter A: {state.counterA}</h2>
           <button onClick={() => dispatch({ type: 'decrementA' })} disabled={state.counterA === 0}>- A</button>
           <button onClick={() => dispatch({ type: 'incrementA' })}>+ A</button>
        </div>
        <div>
            <h2>Counter B: {state.counterB}</h2>
           <button onClick={() => dispatch({ type: 'decrementB' })} disabled={state.counterB === 0}>- B</button>
           <button onClick={() => dispatch({ type: 'incrementB' })}>+ B</button>
           
        </div>
        <button onClick={() => dispatch({ type: 'reset' })}>Reset Both</button>

    </div>
    )
}

export default DoubleCounter;