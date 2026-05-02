import { describe, it, expect } from 'vitest';
import { Calculator } from './calculator';

describe('Calculator', () => {
  describe('add', () => {
    it('should add two positive numbers', () => {
      const calc = new Calculator();
      expect(calc.add(2, 3)).toBe(5);
    });

    it('should add two negative numbers', () => {
      const calc = new Calculator();
      expect(calc.add(-2, -3)).toBe(-5);
    });

    it('should add a positive and a negative number', () => {
      const calc = new Calculator();
      expect(calc.add(5, -3)).toBe(2);
    });

    it('should add zero', () => {
      const calc = new Calculator();
      expect(calc.add(5, 0)).toBe(5);
    });

    it('should throw error for non-finite inputs (Infinity)', () => {
      const calc = new Calculator();
      expect(() => calc.add(Infinity, 5)).toThrow();
    });

    it('should throw error for non-finite inputs (NaN)', () => {
      const calc = new Calculator();
      expect(() => calc.add(NaN, 5)).toThrow();
    });
  });

  describe('subtract', () => {
    it('should subtract two positive numbers', () => {
      const calc = new Calculator();
      expect(calc.subtract(5, 3)).toBe(2);
    });

    it('should subtract two negative numbers', () => {
      const calc = new Calculator();
      expect(calc.subtract(-5, -3)).toBe(-2);
    });

    it('should subtract a negative from a positive', () => {
      const calc = new Calculator();
      expect(calc.subtract(5, -3)).toBe(8);
    });

    it('should subtract zero', () => {
      const calc = new Calculator();
      expect(calc.subtract(5, 0)).toBe(5);
    });

    it('should throw error for non-finite inputs (Infinity)', () => {
      const calc = new Calculator();
      expect(() => calc.subtract(5, Infinity)).toThrow();
    });

    it('should throw error for non-finite inputs (NaN)', () => {
      const calc = new Calculator();
      expect(() => calc.subtract(5, NaN)).toThrow();
    });
  });

  describe('multiply', () => {
    it('should multiply two positive numbers', () => {
      const calc = new Calculator();
      expect(calc.multiply(4, 3)).toBe(12);
    });

    it('should multiply two negative numbers', () => {
      const calc = new Calculator();
      expect(calc.multiply(-4, -3)).toBe(12);
    });

    it('should multiply a positive and a negative number', () => {
      const calc = new Calculator();
      expect(calc.multiply(4, -3)).toBe(-12);
    });

    it('should multiply by zero', () => {
      const calc = new Calculator();
      expect(calc.multiply(5, 0)).toBe(0);
    });

    it('should throw error for non-finite inputs (Infinity)', () => {
      const calc = new Calculator();
      expect(() => calc.multiply(Infinity, 5)).toThrow();
    });

    it('should throw error for non-finite inputs (NaN)', () => {
      const calc = new Calculator();
      expect(() => calc.multiply(NaN, 5)).toThrow();
    });
  });

  describe('divide', () => {
    it('should divide two positive numbers', () => {
      const calc = new Calculator();
      expect(calc.divide(6, 3)).toBe(2);
    });

    it('should divide two negative numbers', () => {
      const calc = new Calculator();
      expect(calc.divide(-6, -3)).toBe(2);
    });

    it('should divide a positive by a negative number', () => {
      const calc = new Calculator();
      expect(calc.divide(6, -3)).toBe(-2);
    });

    it('should divide zero by a number', () => {
      const calc = new Calculator();
      expect(calc.divide(0, 5)).toBe(0);
    });

    it('should throw error for division by zero', () => {
      const calc = new Calculator();
      expect(() => calc.divide(5, 0)).toThrow();
    });

    it('should throw error for non-finite inputs (Infinity)', () => {
      const calc = new Calculator();
      expect(() => calc.divide(Infinity, 5)).toThrow();
    });

    it('should throw error for non-finite inputs (NaN)', () => {
      const calc = new Calculator();
      expect(() => calc.divide(5, NaN)).toThrow();
    });
  });
});
