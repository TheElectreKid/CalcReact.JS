# Calculator.JS in React
## Same calculator as the JS version, with React as its frontend. Still share the same bugs however

    **Known bugs:**
    1. Repeated = feeds the last result back in as the SECOND number.
       prevNum never changes, so SUB and DIV flip, MUL and ADD repeat the wrong operand.
    2. Operator after = re-runs the old operation before continuing.
    3. Back-to-back operators (5 + - 3) lose the stored number, since Number("") is 0.
    4. Typing after = appends to the result (2 then 7 shows 27).
    
    Keep: the chaining check in setOperator. Its condition needs tightening, not removal.
    
    Ideas:
    - Flag (waitForOperand): is the next digit a new number?
    - Remember the second operand for repeated =.
    
    Test after each change:
    5 - 1 = = =      -> 4, 3, 2
    8 / 2 = = =      -> 4, 2, 1
    5 + - 3 =        -> 2
    2 + 3 * 4 =      -> 20
    2 + 3 = * 4 =    -> 20
    2 + 3 = 7        -> shows 7
    
    Still to decide: match the office calculator (check 2 * 3 = = and 5 + =).