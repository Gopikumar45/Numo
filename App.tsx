
import React, { useState, useEffect } from 'react';
import CalculatorButton from './components/CalculatorButton';

const themes = {
  dark: {
    bg: 'bg-slate-900',
    calculatorBg: 'bg-black',
    displayText: 'text-white',
    button: 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800',
    operator: 'bg-yellow-500 hover:bg-yellow-600 active:bg-yellow-700 text-white',
    special: 'bg-gray-400 hover:bg-gray-500 active:bg-gray-600 text-black',
    clear: 'bg-red-500 hover:bg-red-600 active:bg-red-700 text-white',
  },
  light: {
    bg: 'bg-gray-100',
    calculatorBg: 'bg-gray-200',
    displayText: 'text-black',
    button: 'bg-white text-black hover:bg-gray-50 active:bg-gray-100 shadow-sm',
    operator: 'bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white',
    special: 'bg-gray-300 hover:bg-gray-400 active:bg-gray-500 text-black',
    clear: 'bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white',
  },
  retro: {
    bg: 'bg-indigo-900',
    calculatorBg: 'bg-gray-800 border-2 border-cyan-400',
    displayText: 'text-cyan-400',
    button: 'bg-purple-600 text-white hover:bg-purple-700 active:bg-purple-800',
    operator: 'bg-pink-500 hover:bg-pink-600 active:bg-pink-700 text-white',
    special: 'bg-gray-600 hover:bg-gray-700 active:bg-gray-800 text-cyan-400',
    clear: 'bg-teal-500 hover:bg-teal-600 active:bg-teal-700 text-white',
  }
};

type ThemeName = 'dark' | 'light' | 'retro';

const App: React.FC = () => {
  const [displayValue, setDisplayValue] = useState<string>('0');
  const [firstOperand, setFirstOperand] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState<boolean>(false);
  const [theme, setTheme] = useState<ThemeName>('dark');

  const currentTheme = themes[theme];

  useEffect(() => {
    document.body.className = `${currentTheme.bg} transition-colors duration-500`;
  }, [currentTheme.bg]);

  const logoSrc = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAALRSURBVHgB7ZztdaswFIb/EwzKSoQhWZZlWZalYViGZViGZViGZVmGFYiE4f/Ayx0hJbVTn1J653Pfc4/26EAnAThp96wBAAAAAAAAAAAAALhB8oXkBcnHkmR/GDaWZ/vN/bZkH5L3JO8kH458x2y3u20B8k7yocgXkrcldySfS/a63W0Lkvclb0o+n/zYk2z37B/Jt5K/JN+WjLsAAAAAAADAx+QLyX6X314yn+x3u3tDcrvki+RXycclH89s9+wfyb8k/5S8L3m3YdwFAAAAAAAA4MMyDAumL0ne1t2+IvlKclPyn5I/Jff73W8LyT7BcehE/lTyYckzkl8lJ+Q73c2OAYB7S75M8pzk25LP5TtJfg85jSW5K3nb7+6mBQAAAAAAAMDjkmf79W3JR5K/Jb1Xgwd/AxgGn+z7/c7Jd5Jd7v0KAACcIbnH7/6G5I5gONRk2wEAAAAAAACAPyT7/e6+ITlX/B8U5fGwbC/5s9/d/QI+Jvl5yWOSc12+Jfl5yVclrwAAfJPk5ZLPJdcl+UnJ/5LcS3LkNUnu9r+vAABcgMwb9S/Jc5JzXV5Msuv3WpW8AgBwQ/IiyfuS/yS/SvL+5MWS3yR/S/4v+bXk35N/SV4h+S/JL5I3Jbf77R1wJ/J2yVOSM11eS/JiyUslrwAAnCB5Psmfk39Nfpa8Ivky+UHyecl/kpckL0u+TfJzyaOSLyQvSV4VvHmd5BfJv5Jck+TXJN9O/p1k/wE4TfJnyZOSMyVnS/5I8kXJi5L/lHyH5FfJE5L/JXlD8ofk7yS/lrwseVHyquTPJM8j/wAczjRk5R0A8EfkeckLku8lf0n+R/Ir5IfkP5M/JH+TvCF5XfJzyUsl/0/+kvwa+T/kHyQ/SP4u+UDyBslvkq8kL0g+kPwp+W7yO8k/JH8n+WPyHcmvkv8H+T/kP5O8IXlZ8orkr5L/p92zBgAAAAAAAAAAAAC4w/L3AweWd0kSAvcAAAAASUVORK5CYII=";

  const inputDigit = (digit: string) => {
    if (waitingForSecondOperand) {
      setDisplayValue(digit);
      setWaitingForSecondOperand(false);
    } else {
      setDisplayValue(displayValue === '0' ? digit : displayValue + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForSecondOperand) {
      setDisplayValue('0.');
      setWaitingForSecondOperand(false);
      return;
    }
    if (!displayValue.includes('.')) {
      setDisplayValue(displayValue + '.');
    }
  };

  const clearAll = () => {
    setDisplayValue('0');
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };

  const calculate = (first: number, second: number, op: string): number => {
    switch (op) {
      case '+':
        return first + second;
      case '-':
        return first - second;
      case '*':
        return first * second;
      case '/':
        return first / second;
      default:
        return second;
    }
  };
  
  const performOperation = (nextOperator: string) => {
    const inputValue = parseFloat(displayValue);

    if (firstOperand === null) {
      setFirstOperand(inputValue);
    } else if (operator) {
      const result = calculate(firstOperand, inputValue, operator);
      setDisplayValue(String(result));
      setFirstOperand(result);
    }

    setWaitingForSecondOperand(true);
    setOperator(nextOperator);
  };
  
  const handleEquals = () => {
    const inputValue = parseFloat(displayValue);
    if (operator && firstOperand !== null) {
      const result = calculate(firstOperand, inputValue, operator);
      setDisplayValue(String(result));
      setFirstOperand(null);
      setOperator(null);
      setWaitingForSecondOperand(false);
    }
  };
  
  const toggleSign = () => {
    setDisplayValue(String(parseFloat(displayValue) * -1));
  };
  
  const inputPercent = () => {
    const currentValue = parseFloat(displayValue);
    setDisplayValue(String(currentValue / 100));
  };

  const ThemeSwitcher = () => {
    const themeKeys = Object.keys(themes) as ThemeName[];
    const themeColors = ['bg-yellow-500', 'bg-sky-500', 'bg-pink-500'];
    const themeMap: ThemeName[] = ['light', 'dark', 'retro'];

    return (
      <div className="flex justify-end items-center gap-3">
        {themeMap.map((themeName, index) => (
          <button
            key={themeName}
            onClick={() => setTheme(themeName)}
            className={`w-6 h-6 rounded-full transition-all focus:outline-none ${
              themeColors[index % themeColors.length]
            } ${
              theme === themeName ? 'ring-2 ring-offset-2 ring-white ring-offset-slate-900' : ''
            }`}
            aria-label={`Switch to ${themeName} theme`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-xs">
        <div className="flex justify-between items-center mb-4">
           <img src={logoSrc} alt="Numo Nam Logo" className="h-10 w-10" />
           <ThemeSwitcher />
        </div>
        <div className={`${currentTheme.calculatorBg} rounded-3xl shadow-2xl p-4 space-y-4 transition-colors duration-500`}>
          <div className="min-h-[96px] flex items-end justify-end p-4">
            <p className={`${currentTheme.displayText} text-7xl font-thin text-right break-all`}>
              {displayValue}
            </p>
          </div>
          <div className="grid grid-cols-4 gap-2">
            <CalculatorButton label={displayValue !== '0' ? 'C' : 'AC'} onClick={clearAll} className={currentTheme.clear} />
            <CalculatorButton label="+/-" onClick={toggleSign} className={currentTheme.special} />
            <CalculatorButton label="%" onClick={inputPercent} className={currentTheme.special} />
            <CalculatorButton label="÷" onClick={() => performOperation('/')} className={currentTheme.operator} />

            <CalculatorButton label="7" onClick={() => inputDigit('7')} className={currentTheme.button} />
            <CalculatorButton label="8" onClick={() => inputDigit('8')} className={currentTheme.button} />
            <CalculatorButton label="9" onClick={() => inputDigit('9')} className={currentTheme.button} />
            <CalculatorButton label="×" onClick={() => performOperation('*')} className={currentTheme.operator} />

            <CalculatorButton label="4" onClick={() => inputDigit('4')} className={currentTheme.button} />
            <CalculatorButton label="5" onClick={() => inputDigit('5')} className={currentTheme.button} />
            <CalculatorButton label="6" onClick={() => inputDigit('6')} className={currentTheme.button} />
            <CalculatorButton label="-" onClick={() => performOperation('-')} className={currentTheme.operator} />

            <CalculatorButton label="1" onClick={() => inputDigit('1')} className={currentTheme.button} />
            <CalculatorButton label="2" onClick={() => inputDigit('2')} className={currentTheme.button} />
            <CalculatorButton label="3" onClick={() => inputDigit('3')} className={currentTheme.button} />
            <CalculatorButton label="+" onClick={() => performOperation('+')} className={currentTheme.operator} />

            <CalculatorButton label="0" onClick={() => inputDigit('0')} className={`${currentTheme.button} col-span-2`} />
            <CalculatorButton label="." onClick={inputDecimal} className={currentTheme.button} />
            <CalculatorButton label="=" onClick={handleEquals} className={currentTheme.operator} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
