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
  });

  describe('subtract', () => {
    it('should subtract two positive numbers correctly', () => {
      expect(calculator.subtract('5,3')).toBe(2);
    });

    it('should handle single number', () => {
      expect(calculator.subtract('5')).toBe(5);
    });
  });

  describe('multiply', () => {
    it('should multiply two positive numbers correctly', () => {
      expect(calculator.multiply('2,3')).toBe(6);
    });

    it('should multiply by zero correctly', () => {
      expect(calculator.multiply('5,0')).toBe(0);
    });
  });

  describe('divide', () => {
    it('should divide two positive numbers correctly', () => {
      expect(calculator.divide('6,2')).toBe(3);
    });

    it('should throw error when dividing by zero', () => {
      expect(() => calculator.divide('5,0')).toThrow('Division by zero is not allowed');
    });
  });
});
