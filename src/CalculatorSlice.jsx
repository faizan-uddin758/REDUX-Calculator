import { createSlice } from "@reduxjs/toolkit";

 const CalculatorSlice=createSlice({
  name: "calculator",
  initialState: {
    currentValue: "0",
    previousValue: null,
    operator: null
  },
  reducers: {
    enterDigit: (state, action) => {
      state.currentValue =state.currentValue === "0"? action.payload : state.currentValue + action.payload;
    },
    chooseOperator: (state, action) => {
      if (state.operator && state.previousValue !== null) {
        // Calculate intermediate result if user chains operators
        const prev = parseFloat(state.previousValue);
        const curr = parseFloat(state.currentValue);
        switch (state.operator) {
          case "+": state.previousValue = String(prev + curr); break;
          case "-": state.previousValue = String(prev - curr); break;
          case "*": state.previousValue = String(prev * curr); break;
          case "/": state.previousValue = curr !== 0 ? String(prev / curr) : "Error" ; break ;                
          default: break;
        }
      }
      else
      {
        state.previousValue = state.currentValue;
      }
      state.operator = action.payload;
      state.currentValue = "0";
    },

    calculate: (state) => {
      if (state.previousValue !== null && state.operator !== null) 
      {
        const prev = parseFloat(state.previousValue);
        const curr = parseFloat(state.currentValue);
        let result = 0;
        switch (state.operator) {
          case "+": result = prev + curr; break;
          case "-": result = prev - curr; break;
          case "*": result = prev * curr; break;
          case "/": result = curr !== 0 ? prev / curr : "Error"; break;
          default: break;
        }
        state.currentValue = String(result);
        state.previousValue = null;
        state.operator = null;
      }
    },
    clear: (state) => {
      state.currentValue = "0";
      state.previousValue = null;
      state.operator = null;
    }
  }
});

export const { enterDigit, chooseOperator, calculate, clear } = CalculatorSlice.actions;
export default CalculatorSlice.reducer;



