import * as React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Calc from './Calc';

describe('Calc Component', () => {
  test('renders with default display of 0', () => {
    const { container } = render(<Calc />);
    const display = container.querySelector('.display');
    expect(display).toHaveTextContent('0');
  });

  test('displays numbers when clicked', () => {
    const { container } = render(<Calc />);
    fireEvent.click(screen.getByText('7', { selector: 'button' }));
    const display = container.querySelector('.display');
    expect(display).toHaveTextContent('7');
  });

  test('handles addition', () => {
    const { container } = render(<Calc />);
    fireEvent.click(screen.getByText('2', { selector: 'button' }));
    fireEvent.click(screen.getByText('+', { selector: 'button' }));
    fireEvent.click(screen.getByText('3', { selector: 'button' }));
    fireEvent.click(screen.getByText('=', { selector: 'button' }));
    const display = container.querySelector('.display');
    expect(display).toHaveTextContent('5');
  });

  test('handles multiplication', () => {
    const { container } = render(<Calc />);
    fireEvent.click(screen.getByText('3', { selector: 'button' }));
    fireEvent.click(screen.getByText('x', { selector: 'button' }));
    fireEvent.click(screen.getByText('4', { selector: 'button' }));
    fireEvent.click(screen.getByText('=', { selector: 'button' }));
    const display = container.querySelector('.display');
    expect(display).toHaveTextContent('12');
  });

  test('handles exponentiation', () => {
    const { container } = render(<Calc />);
    fireEvent.click(screen.getByText('2', { selector: 'button' }));
    fireEvent.click(screen.getByText('^', { selector: 'button' }));
    fireEvent.click(screen.getByText('3', { selector: 'button' }));
    fireEvent.click(screen.getByText('=', { selector: 'button' }));
    const display = container.querySelector('.display');
    expect(display).toHaveTextContent('8');
  });

  test('handles complex exponent: 5^2 = 25', () => {
    const { container } = render(<Calc />);
    fireEvent.click(screen.getByText('5', { selector: 'button' }));
    fireEvent.click(screen.getByText('^', { selector: 'button' }));
    fireEvent.click(screen.getByText('2', { selector: 'button' }));
    fireEvent.click(screen.getByText('=', { selector: 'button' }));
    const display = container.querySelector('.display');
    expect(display).toHaveTextContent('25');
  });

  test('clear button resets display', () => {
    const { container } = render(<Calc />);
    fireEvent.click(screen.getByText('7', { selector: 'button' }));
    const display = container.querySelector('.display');
    expect(display).toHaveTextContent('7');
    fireEvent.click(screen.getByText('C', { selector: 'button' }));
    expect(display).toHaveTextContent('0');
  });

  test('division by zero shows error', () => {
    render(<Calc />);
    fireEvent.click(screen.getByText('5', { selector: 'button' }));
    fireEvent.click(screen.getByText('/', { selector: 'button' }));
    fireEvent.click(screen.getByText('0', { selector: 'button' }));
    fireEvent.click(screen.getByText('=', { selector: 'button' }));
    expect(screen.getByText('Division by zero')).toBeInTheDocument();
  });

  test('handles parentheses combo inserts ()', () => {
    const { container } = render(<Calc />);
    fireEvent.click(screen.getByText('2', { selector: 'button' }));
    fireEvent.click(screen.getByText('+', { selector: 'button' }));
    fireEvent.click(screen.getByText('3', { selector: 'button' }));
    fireEvent.click(screen.getByText('()', { selector: 'button' }));
    const display = container.querySelector('.display');
    expect(display).toHaveTextContent('2+3()');
  });

  test('handles factorial: 5! = 120', () => {
    const { container } = render(<Calc />);
    fireEvent.click(screen.getByText('5', { selector: 'button' }));
    fireEvent.click(screen.getByText('n!', { selector: 'button' }));
    fireEvent.click(screen.getByText('=', { selector: 'button' }));
    const display = container.querySelector('.display');
    expect(display).toHaveTextContent('120');
  });

  test('factorial of negative via () shows parse error', () => {
    render(<Calc />);
    fireEvent.click(screen.getByText('()', { selector: 'button' }));
    fireEvent.click(screen.getByText('-', { selector: 'button' }));
    fireEvent.click(screen.getByText('3', { selector: 'button' }));
    fireEvent.click(screen.getByText('n!', { selector: 'button' }));
    fireEvent.click(screen.getByText('=', { selector: 'button' }));
    expect(screen.getByText('Unexpected token')).toBeInTheDocument();
  });

  test('handles chained operations', () => {
    const { container } = render(<Calc />);
    fireEvent.click(screen.getByText('1', { selector: 'button' }));
    fireEvent.click(screen.getByText('+', { selector: 'button' }));
    fireEvent.click(screen.getByText('2', { selector: 'button' }));
    fireEvent.click(screen.getByText('+', { selector: 'button' }));
    fireEvent.click(screen.getByText('3', { selector: 'button' }));
    fireEvent.click(screen.getByText('=', { selector: 'button' }));
    const display = container.querySelector('.display');
    expect(display).toHaveTextContent('6');
  });

  test('backspace removes last character', () => {
    const { container } = render(<Calc />);
    fireEvent.click(screen.getByText('1', { selector: 'button' }));
    fireEvent.click(screen.getByText('2', { selector: 'button' }));
    fireEvent.click(screen.getByText('3', { selector: 'button' }));
    fireEvent.click(screen.getByText('⌫', { selector: 'button' }));
    const display = container.querySelector('.display');
    expect(display).toHaveTextContent('12');
  });

  test('backspace on empty expression does nothing', () => {
    const { container } = render(<Calc />);
    fireEvent.click(screen.getByText('⌫', { selector: 'button' }));
    const display = container.querySelector('.display');
    expect(display).toHaveTextContent('0');
  });

  test('backspace clears error state', () => {
    render(<Calc />);
    fireEvent.click(screen.getByText('5', { selector: 'button' }));
    fireEvent.click(screen.getByText('/', { selector: 'button' }));
    fireEvent.click(screen.getByText('0', { selector: 'button' }));
    fireEvent.click(screen.getByText('=', { selector: 'button' }));
    expect(screen.getByText('Division by zero')).toBeInTheDocument();
    fireEvent.click(screen.getByText('⌫', { selector: 'button' }));
    expect(screen.queryByText('Division by zero')).not.toBeInTheDocument();
  });
});
