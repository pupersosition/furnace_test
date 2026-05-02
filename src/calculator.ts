export class Calculator {
  private validateInputs(a: number, b: number): void {
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      throw new Error('Inputs must be finite numbers');
    }
  }

  add(a: number, b: number): number {
    this.validateInputs(a, b);
    return a + b;
  }

  subtract(a: number, b: number): number {
    this.validateInputs(a, b);
    return a - b;
  }

  multiply(a: number, b: number): number {
    this.validateInputs(a, b);
    return a * b;
  }

  divide(a: number, b: number): number {
    this.validateInputs(a, b);
    if (b === 0) {
      throw new Error('Division by zero is not allowed');
    }
    return a / b;
  }
}
