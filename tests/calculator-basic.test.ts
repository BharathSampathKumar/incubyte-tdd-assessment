import { Calculator } from '../src/calculator-basic';


describe('Calculator', () => {
  let calculator: Calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  describe('add', () => {
    it('should add two positive numbers correctly', () => {
      expect(calculator.add('2,3')).toBe(5);
    });

    it('should add multiple positive numbers correctly', () => {
      expect(calculator.add('1,2,3,4')).toBe(10);
    });

    it('should return 0 for empty string', () => {
      expect(calculator.add('')).toBe(0);
    });

    it('should handle single number', () => {
      expect(calculator.add('5')).toBe(5);
    });

    it('should handle custom delimiter', () => {
      expect(calculator.add('//;\n1;2;3')).toBe(6);
    });

    it('should throw error for negative numbers', () => {
      expect(() => calculator.add('2,-3')).toThrow('negative numbers not allowed -3');
    });

    it('should throw error for multiple negative numbers', () => {
      expect(() => calculator.add('-1,-2')).toThrow('negative numbers not allowed -1, -2');
    });

    it('should throw error for negative numbers with custom delimiter', () => {
      expect(() => calculator.add('//;\n1;-2;3')).toThrow('negative numbers not allowed -2');
    });

    it('should ignore numbers above 1000', () => {
      expect(calculator.add('2,1001')).toBe(2);
    });

    it('should ignore multiple numbers above 1000', () => {
      expect(calculator.add('1,2,1001,2000')).toBe(3);
    });

    it('should handle numbers exactly at 1000', () => {
      expect(calculator.add('1,1000')).toBe(1001);
    });

    it('should ignore numbers above 1000 with custom delimiter', () => {
      expect(calculator.add('//;\n1;1001;2')).toBe(3);
    });

    it('should handle multiple delimiters', () => {
      expect(calculator.add('//[;][:]\n1:2;3')).toBe(6);
    });

    it('should handle multiple delimiters with more than two', () => {
      expect(calculator.add('//[;][:][*]\n1:2;3*4')).toBe(10);
    });

    it('should handle multiple delimiters with special characters', () => {
      expect(calculator.add('//[**][%%]\n1**2%%3')).toBe(6);
    });

    it('should handle multiple delimiters with numbers above 1000', () => {
      expect(calculator.add('//[;][:]\n1:1001;2')).toBe(3);
    });

    it('should throw error for negative numbers with multiple delimiters', () => {
      expect(() => calculator.add('//[;][:]\n1:-2;3')).toThrow('negative numbers not allowed -2');
    });
  });

  describe('subtract', () => {
    it('should subtract two positive numbers correctly', () => {
      expect(calculator.subtract('5,3')).toBe(2);
    });

    it('should handle single number', () => {
      expect(calculator.subtract('5')).toBe(5);
    });

    it('should throw error for negative numbers', () => {
      expect(() => calculator.subtract('5,-3')).toThrow('negative numbers not allowed -3');
    });

    it('should ignore numbers above 1000', () => {
      expect(calculator.subtract('10,1001')).toBe(10);
    });

    it('should ignore multiple numbers above 1000', () => {
      expect(calculator.subtract('20,5,1001,2000')).toBe(15);
    });

    it('should handle multiple delimiters', () => {
      expect(calculator.subtract('//[;][:]\n10:3;2')).toBe(5);
    });
  });

  describe('multiply', () => {
    it('should multiply two positive numbers correctly', () => {
      expect(calculator.multiply('2,3')).toBe(6);
    });

    it('should multiply by zero correctly', () => {
      expect(calculator.multiply('5,0')).toBe(0);
    });

    it('should throw error for negative numbers', () => {
      expect(() => calculator.multiply('2,-3')).toThrow('negative numbers not allowed -3');
    });

    it('should ignore numbers above 1000', () => {
      expect(calculator.multiply('2,1001')).toBe(2);
    });

    it('should ignore multiple numbers above 1000', () => {
      expect(calculator.multiply('2,3,1001,2000')).toBe(6);
    });

    it('should handle multiple delimiters', () => {
      expect(calculator.multiply('//[;][:]\n2:3;4')).toBe(24);
    });
  });

  describe('divide', () => {
    it('should divide two positive numbers correctly', () => {
      expect(calculator.divide('6,2')).toBe(3);
    });

    it('should throw error when dividing by zero', () => {
      expect(() => calculator.divide('5,0')).toThrow('Division by zero is not allowed');
    });

    it('should throw error for negative numbers', () => {
      expect(() => calculator.divide('6,-2')).toThrow('negative numbers not allowed -2');
    });

    it('should ignore numbers above 1000', () => {
      expect(calculator.divide('6,1001')).toBe(6);
    });

    it('should ignore multiple numbers above 1000', () => {
      expect(calculator.divide('12,2,1001,2000')).toBe(6);
    });

    it('should handle multiple delimiters', () => {
      expect(calculator.divide('//[;][:]\n12:2;3')).toBe(2);
    });
  });
});
