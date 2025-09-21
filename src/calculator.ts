export class Calculator {
  private parseNumbers(input: string): number[] {
    if (!input || input.trim() === '') {
      return [];
    }
    
    let delimiter: string;
    let numbersString: string;
    
    // Check if input starts with custom delimiter format: //[delimiter] or //[delim1][delim2]...
    if (input.startsWith('//')) {
      const newlineIndex = input.indexOf('\n');
      if (newlineIndex === -1) {
        throw new Error('Custom delimiter format must end with newline character');
      }
      
      const delimiterString = input.substring(2, newlineIndex);
      if (delimiterString === '') {
        throw new Error('Custom delimiter cannot be empty');
      }
      
      numbersString = input.substring(newlineIndex + 1);
      
      // Check if it's multiple delimiters format: [delim1][delim2]...
      if (delimiterString.startsWith('[') && delimiterString.includes('][')) {
        // Multiple delimiters format: [delim1][delim2]...
        const delimiterMatches = delimiterString.match(/\[([^\]]+)\]/g);
        if (!delimiterMatches || delimiterMatches.length === 0) {
          throw new Error('Invalid multiple delimiter format');
        }
        
        // Extract delimiters and escape special regex characters
        const delimiters = delimiterMatches.map(match => {
          const delim = match.slice(1, -1); // Remove [ and ]
          return delim.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        });
        
        // Join delimiters with | for regex OR
        delimiter = delimiters.join('|');
      } else {
        // Single delimiter format: //delimiter
        delimiter = delimiterString.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      }
    } else {
      // Use default delimiters: comma, space, newline, tab
      delimiter = '[,\\s\\n\\t]+';
      numbersString = input;
    }
    
    // Split by delimiter and filter out empty strings
    const numberStrings = numbersString
      .split(new RegExp(delimiter))
      .map(str => str.trim())
      .filter(str => str !== '');
    
    // Check for invalid numbers and collect negative numbers
    const negativeNumbers: string[] = [];
    const numbers = numberStrings.map(str => {
      const num = parseFloat(str);
      if (isNaN(num)) {
        throw new Error(`Invalid number: "${str}"`);
      }
      if (num < 0) {
        negativeNumbers.push(str);
      }
      return num;
    });
    
    // Throw error with all negative numbers if any found
    if (negativeNumbers.length > 0) {
      throw new Error(`negative numbers not allowed ${negativeNumbers.join(', ')}`);
    }
    
    // Filter out numbers greater than 1000
    const filteredNumbers = numbers.filter(num => num <= 1000);
    
    return filteredNumbers;
  }

  add(input: string): number {
    const numbers = this.parseNumbers(input);
    if (numbers.length === 0) {
      return 0;
    }
    return numbers.reduce((sum, num) => sum + num, 0);
  }

  subtract(input: string): number {
    const numbers = this.parseNumbers(input);
    if (numbers.length === 0) {
      return 0;
    }
    if (numbers.length === 1) {
      return numbers[0];
    }
    return numbers.reduce((result, num, index) => {
      if (index === 0) {
        return num;
      }
      return result - num;
    });
  }

  multiply(input: string): number {
    const numbers = this.parseNumbers(input);
    if (numbers.length === 0) {
      return 1;
    }
    return numbers.reduce((product, num) => product * num, 1);
  }

  divide(input: string): number {
    const numbers = this.parseNumbers(input);
    if (numbers.length === 0) {
      throw new Error('At least one number is required for division');
    }
    if (numbers.length === 1) {
      return numbers[0];
    }
    
    // Check for division by zero
    for (let i = 1; i < numbers.length; i++) {
      if (numbers[i] === 0) {
        throw new Error('Division by zero is not allowed');
      }
    }
    
    return numbers.reduce((result, num, index) => {
      if (index === 0) {
        return num;
      }
      return result / num;
    });
  }
}
