import React, { useState, useEffect, useCallback } from 'react';
import Display from './Display';
import Button from './Button';
import { ButtonVariant, Operator } from '../types';

type SoundType = 'number' | 'operator' | 'equals' | 'clear' | 'memory';

const Calculator: React.FC = () => {
  const [currentValue, setCurrentValue] = useState<string>('0');
  const [previousValue, setPreviousValue] = useState<string | null>(null);
  const [operator, setOperator] = useState<Operator>(null);
  const [isNewEntry, setIsNewEntry] = useState<boolean>(true);
  const [memory, setMemory] = useState<number>(0);

  // Sound effects
  const playSound = useCallback((type: SoundType) => {
    let url = '';
    switch (type) {
      case 'number':
        url = 'https://assets.mixkit.co/sfx/preview/mixkit-modern-click-box-check-1120.mp3';
        break;
      case 'operator':
        url = 'https://assets.mixkit.co/sfx/preview/mixkit-click-melodic-tone-1129.mp3';
        break;
      case 'equals':
        url = 'https://assets.mixkit.co/sfx/preview/mixkit-arcade-game-jump-coin-216.mp3';
        break;
      case 'clear':
        url = 'https://assets.mixkit.co/sfx/preview/mixkit-sci-fi-click-900.mp3';
        break;
      case 'memory':
        url = 'https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3';
        break;
    }
    
    if (url) {
        const audio = new Audio(url);
        audio.volume = 0.5;
        audio.currentTime = 0;
        audio.play().catch(() => {});
    }
  }, []);

  const handleNumber = useCallback((num: string) => {
    playSound('number');
    setCurrentValue(prev => {
      if (isNewEntry) {
        setIsNewEntry(false);
        return num;
      }
      return prev === '0' ? num : prev + num;
    });
  }, [isNewEntry, playSound]);

  const handleDecimal = useCallback(() => {
    playSound('number');
    setCurrentValue(prev => {
      if (isNewEntry) {
        setIsNewEntry(false);
        return '0.';
      }
      if (!prev.includes('.')) {
        return prev + '.';
      }
      return prev;
    });
  }, [isNewEntry, playSound]);

  const calculate = useCallback((silent: boolean = false) => {
    if (!previousValue || !operator) return;

    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);
    let result = 0;

    switch (operator) {
      case '+': result = prev + current; break;
      case '-': result = prev - current; break;
      case '×': result = prev * current; break;
      case '÷': result = prev / current; break;
    }

    let resultStr = result.toString();
    if (resultStr.length > 10) {
        resultStr = result.toPrecision(8);
    }
    if (resultStr.includes('.')) {
        resultStr = parseFloat(resultStr).toString();
    }

    setCurrentValue(resultStr);
    setPreviousValue(resultStr);
    setOperator(null);
    setIsNewEntry(true);
  }, [currentValue, previousValue, operator]);

  const handleOperator = useCallback((op: Operator) => {
    playSound('operator');
    if (operator && !isNewEntry && previousValue) {
      calculate(true);
    } else {
      setPreviousValue(currentValue);
    }
    setOperator(op);
    setIsNewEntry(true);
  }, [currentValue, isNewEntry, operator, previousValue, calculate, playSound]);

  const handleEquals = useCallback(() => {
    playSound('equals');
    calculate();
  }, [calculate, playSound]);

  const handleClear = useCallback(() => {
    playSound('clear');
    setCurrentValue('0');
    setPreviousValue(null);
    setOperator(null);
    setIsNewEntry(true);
  }, [playSound]);

  const handleBackspace = useCallback(() => {
    playSound('number');
    setCurrentValue(prev => {
      if (prev.length <= 1 || isNewEntry) return '0';
      return prev.slice(0, -1);
    });
  }, [isNewEntry, playSound]);

  // Memory Functions
  const handleMemoryClear = useCallback(() => {
    playSound('memory');
    setMemory(0);
  }, [playSound]);

  const handleMemoryRecall = useCallback(() => {
    playSound('memory');
    setCurrentValue(memory.toString());
    setIsNewEntry(true);
  }, [memory, playSound]);

  const handleMemoryAdd = useCallback(() => {
    playSound('memory');
    setMemory(prev => prev + (parseFloat(currentValue) || 0));
    setIsNewEntry(true);
  }, [currentValue, playSound]);

  const handleMemorySubtract = useCallback(() => {
    playSound('memory');
    setMemory(prev => prev - (parseFloat(currentValue) || 0));
    setIsNewEntry(true);
  }, [currentValue, playSound]);

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is in an input (though none exist currently)
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      const { key } = e;

      if (/[0-9]/.test(key)) {
        handleNumber(key);
      } else if (key === '.') {
        handleDecimal();
      } else if (key === '+') {
        handleOperator('+');
      } else if (key === '-') {
        handleOperator('-');
      } else if (key === '*') {
        handleOperator('×');
      } else if (key === '/') {
        e.preventDefault();
        handleOperator('÷');
      } else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        handleEquals();
      } else if (key === 'Escape' || key.toLowerCase() === 'c') {
        handleClear();
      } else if (key === 'Backspace') {
        handleBackspace();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNumber, handleDecimal, handleOperator, handleEquals, handleClear, handleBackspace]);

  return (
    <div className="w-full max-w-md mx-auto p-2">
      <Display value={currentValue} hasMemory={memory !== 0} />
      
      <div className="grid grid-cols-5 gap-3 p-1">
        <Button label="MC" variant={ButtonVariant.PURPLE} onClick={handleMemoryClear} className="h-16 text-2xl" />
        <Button label="MR" variant={ButtonVariant.PURPLE} onClick={handleMemoryRecall} className="h-16 text-2xl" />
        <Button label="M-" variant={ButtonVariant.PURPLE} onClick={handleMemorySubtract} className="h-16 text-2xl" />
        <Button label="M+" variant={ButtonVariant.PURPLE} onClick={handleMemoryAdd} className="h-16 text-2xl" />
        <Button label="C" variant={ButtonVariant.RED} onClick={handleClear} className="h-16" />

        <Button label="7" variant={ButtonVariant.BLUE} onClick={() => handleNumber('7')} className="h-20" />
        <Button label="8" variant={ButtonVariant.BLUE} onClick={() => handleNumber('8')} className="h-20" />
        <Button label="9" variant={ButtonVariant.BLUE} onClick={() => handleNumber('9')} className="h-20" />
        <Button label="÷" variant={ButtonVariant.RED} onClick={() => handleOperator('÷')} className="h-20" />
        <Button label="×" variant={ButtonVariant.YELLOW} onClick={() => handleOperator('×')} className="h-20" />

        <Button label="4" variant={ButtonVariant.BLUE} onClick={() => handleNumber('4')} className="h-20" />
        <Button label="5" variant={ButtonVariant.BLUE} onClick={() => handleNumber('5')} className="h-20" />
        <Button label="6" variant={ButtonVariant.BLUE} onClick={() => handleNumber('6')} className="h-20" />
        <Button label="-" variant={ButtonVariant.RED} onClick={() => handleOperator('-')} className="h-20" />
        <Button label="+" variant={ButtonVariant.YELLOW} onClick={() => handleOperator('+')} className="h-20" />

        <Button label="1" variant={ButtonVariant.BLUE} onClick={() => handleNumber('1')} className="h-20" />
        <Button label="2" variant={ButtonVariant.BLUE} onClick={() => handleNumber('2')} className="h-20" />
        <Button label="3" variant={ButtonVariant.BLUE} onClick={() => handleNumber('3')} className="h-20" />
        
        <div className="col-span-2 row-span-2">
           <Button 
             label="=" 
             variant={ButtonVariant.GREEN} 
             onClick={handleEquals} 
             className="w-full h-full" 
             large 
           />
        </div>

        <Button label="0" variant={ButtonVariant.BLUE} onClick={() => handleNumber('0')} className="col-span-2 h-20" />
        <Button label="." variant={ButtonVariant.BLUE} onClick={handleDecimal} className="h-20" />
      </div>
    </div>
  );
};

export default Calculator;