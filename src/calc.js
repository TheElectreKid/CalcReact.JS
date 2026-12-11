    //Constant holder, a thingy where that:
    //   IF the operator is not changed again, pressing '=' continously evaluates the current A and B 
    //   Otherwise, 


export const OpENUM = Object.freeze({
  ADD: 0,
  SUB: 1,
  MUL: 2,
  DIV: 3
});

//Calculator ===
export const calculator = {
    inputBuffer: "",
    numA: 0,
    mathOperator: null,
    numB: 0,

    //Methods
    typeDigit(digit) {
        this.inputBuffer += digit;
        this.waitinForOperand -
        console.log("buff:", this.inputBuffer, "numA:", this.numA, "op:", this.mathOperator, "numB:", this.numB)
    },
    typeDecimal() {
        if (!this.inputBuffer.includes('.')) {
            this.inputBuffer += '.';

        }
    },
    clearBuffer() {
        this.inputBuffer = "";
    },
    setOperator(operator) {
        this.mathOperator = operator
        this.numA = Number(this.inputBuffer)
        this.clearBuffer()
        console.log("buff:", this.inputBuffer, "numA:", this.numA, "op:", this.mathOperator, "numB:", this.numB)
    },
    calculate() {
        this.numB = this.numA
        this.numA = Number(this.inputBuffer)
        //======================================================
        const a = this.numA;
        const b = this.numB;
        let result = 0;

        switch (this.mathOperator) {
            case OpENUM.ADD:
                result = a + b;
                break;
            case OpENUM.SUB:
                result = a - b;
                break;
            case OpENUM.MUL:
                result = a * b;
                break;
            case OpENUM.DIV:
                if (b === 0) {
                    this.inputBuffer = "Error";
                    this.numA = null;
                    this.mathOperator = null;
        
                    return;
                }
                result = a / b;
                break;
            default:
                return;
        }
        //======================================================
        this.inputBuffer = String(result)
        console.log("buff:", this.inputBuffer, "numA:", this.numA, "op:", this.mathOperator, "numB:", this.numB)

    },
    allClear() {
        this.inputBuffer = "";
        this.numA = null;
        this.mathOperator = null;
    }
};