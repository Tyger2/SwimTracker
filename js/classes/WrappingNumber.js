export class WrappingNumber {
    constructor(input, min, max, step=1) {
        this.input = input;
        this.step = step
        input.min = min - step;
        input.max = max + step;

        input.addEventListener("input", () => {
            if (input.value > max)
                input.value = min;
            else if (input.value < min)
                input.value = max;
        })
    }
}