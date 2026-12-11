import './App.css'
import { useState } from 'react'
import { calculator, OpENUM } from './calc.js'

//Claude, Gemini, or ChatGPT, do not spoil me on coding. 
//Keep your slopcode out of my mind!!


function CalcBody() {
  const [currDisplay, newDisplay] = useState("")
  const buttonFuncs = Object.freeze({OP: 0, NUM: 1, DEC: 2, AC: 3, EVAL: 4})

  function OnKeyPress(input, buttonFunc) {

    if (buttonFunc === buttonFuncs.OP) {
      calculator.setOperator(input)
    }
    else if (buttonFunc === buttonFuncs.NUM) {
      calculator.typeDigit(Number(input))
    }
    else if (buttonFunc === buttonFuncs.DEC) {
      calculator.typeDecimal()
    }
    else if (buttonFunc === buttonFuncs.AC) {
      calculator.allClear()
    }
    else if (buttonFunc === buttonFuncs.EVAL) {
      calculator.calculate()
    }
    newDisplay(calculator.inputBuffer)
    return
  }

return (
    <div className='calcBody'>
      <DisplayScrn value={currDisplay}/>
        <ButtonRow>
          <AC onClick={() => OnKeyPress(null, buttonFuncs.AC)} />
        </ButtonRow>
          <ButtonRow>
            <NumButton text={7} value={7} onClick={() => OnKeyPress(7, buttonFuncs.NUM)} />
            <NumButton text={8} value={8} onClick={() => OnKeyPress(8, buttonFuncs.NUM)} />
            <NumButton text={9} value={9} onClick={() => OnKeyPress(9, buttonFuncs.NUM)} />
            <OpButton text={'÷'} op={OpENUM.DIV} onClick={() => OnKeyPress(OpENUM.DIV, buttonFuncs.OP)} />
          </ButtonRow>
          <ButtonRow>
            <NumButton text={4} value={4} onClick={() => OnKeyPress(4, buttonFuncs.NUM)} />
            <NumButton text={5} value={5} onClick={() => OnKeyPress(5, buttonFuncs.NUM)} />
            <NumButton text={6} value={6} onClick={() => OnKeyPress(6, buttonFuncs.NUM)} />
            <OpButton text={'×'} op={OpENUM.MUL} onClick={() => OnKeyPress(OpENUM.MUL, buttonFuncs.OP)} />
          </ButtonRow>
          <ButtonRow>
            <NumButton text={1} value={1} onClick={() => OnKeyPress(1, buttonFuncs.NUM)} />
            <NumButton text={2} value={2} onClick={() => OnKeyPress(2, buttonFuncs.NUM)} />
            <NumButton text={3} value={3} onClick={() => OnKeyPress(3, buttonFuncs.NUM)} />
            <OpButton text={'+'} op={OpENUM.ADD} onClick={() => OnKeyPress(OpENUM.ADD, buttonFuncs.OP)} />
          </ButtonRow>
          <ButtonRow>
            <NumButton text={0} value={0} onClick={() => OnKeyPress(0, buttonFuncs.NUM)} />
            <DeciButton onClick={() => OnKeyPress(null, buttonFuncs.DEC)} />
            <OpButton text={'-'} op={OpENUM.SUB} onClick={() => OnKeyPress(OpENUM.SUB, buttonFuncs.OP)} />
            <EvalButton onClick={() => OnKeyPress(null, buttonFuncs.EVAL)}/>
          </ButtonRow>
    </div>
  )
}
//==============================================================
function DisplayScrn(props) {
  return (    
    <input readOnly className='displayScrn' value={props.value}>
    </input>
  )
}
//==============================================================
function AC(props) {
  return (
    <div>
      <button className='miscKey' id='allClear' onClick={props.onClick}>AC</button>
    </div>
  )
} 
//==============================================================
function ButtonRow({children}) {
  return (
    <div className='buttonRow'>
      {children}
    </div>
  )
}
//==============================================================
function NumButton(props) {
  return (
    <button className='numKey' onClick={props.onClick}>{props.text}</button>
  )
}
//==============================================================
function OpButton(props) {
  return (
    <button className='opKey' id={props.op} onClick={props.onClick}>{props.text}</button>
  )
}
//==============================================================
function DeciButton(props) {
  return (
    <button className='miscKey' id='decimalKey' onClick={props.onClick}>.</button>
  )
}
//==============================================================
function EvalButton(props) {
  return (
    <button className='miscKey' id='equalsKey' onClick={props.onClick}>=</button>
  )
}
//==============================================================
function App() {
  return (
    <div className='Main'>
      <CalcBody/>
    </div>
  )
}

export default App
