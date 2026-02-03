export enum ButtonVariant {
  BLUE = 'BLUE',
  RED = 'RED',
  YELLOW = 'YELLOW',
  GREEN = 'GREEN',
  PURPLE = 'PURPLE'
}

export type Operator = '+' | '-' | '×' | '÷' | null;

export interface CalculatorState {
  currentValue: string;
  previousValue: string | null;
  operator: Operator;
  isNewEntry: boolean; // Flag to clear screen on next number input after an operation
  memory: number;
}
