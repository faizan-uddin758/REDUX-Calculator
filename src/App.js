import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { enterDigit, chooseOperator, calculate, clear } from "./CalculatorSlice";
import styled from "styled-components";

export default function App() {
  const dispatch = useDispatch();
  const value = useSelector((state) => state.calculator.currentValue);

  const digits = ["7","8","9","4","5","6","1","2","3","0"];
  const operators = ["+","-","*","/"];

  return (
    <Wrapper>
   <div className="calculator">
      <div className="display">{value}</div>
      <div className="buttons">
        {digits.map((n) => (
          <button key={n} onClick={() => dispatch(enterDigit(n))}>{n}</button>
        ))}
        {operators.map((op) => (<button key={op} className="operator" onClick={() => dispatch(chooseOperator(op))}>{op}</button>
        ))}
        <button className="equals" onClick={() => dispatch(calculate())}>=</button>
        <button className="clear" onClick={() => dispatch(clear())}>C</button>
      </div>
    </div>
   </Wrapper>
  );
}

const Wrapper=styled.section`
body {
  background: #222;
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.calculator {
  background: #333;
  padding: 20px;
  border-radius: 10px;
  color:white;
}

.display {
  font-size: 2rem;
  background: black;
  padding: 10px;
  margin-bottom: 10px;
  border-radius: 5px;
  text-align: right;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 60px);
  gap: 10px;
}

button {
  padding: 15px;
  font-size: 1.2rem;
  border: none;
  border-radius: 5px;
  background: #555;
  color: white;
  cursor: pointer;
}

button.operator { background: orange; }
button.equals { background: green; }
button.clear { background: red; }
button:hover { opacity: 0.8; }
`
