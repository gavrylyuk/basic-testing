// Uncomment the code below and write your tests
import { simpleCalculator, Action } from './index';

const testCases = [
  // Valid operations
  { a: 5, b: 3, action: Action.Add, expected: 8 },
  { a: 10, b: 4, action: Action.Subtract, expected: 6 },
  { a: 6, b: 7, action: Action.Multiply, expected: 42 },
  { a: 20, b: 5, action: Action.Divide, expected: 4 },
  { a: 2, b: 3, action: Action.Exponentiate, expected: 8 },

  // Invalid actions
  { a: 2, b: 3, action: '%', expected: null },
  { a: 5, b: 5, action: 'unknown', expected: null },

  // Invalid arguments
  { a: '2', b: 3, action: Action.Add, expected: null },
  { a: 2, b: '3', action: Action.Subtract, expected: null },
  { a: 'foo', b: 'bar', action: Action.Multiply, expected: null },
];

describe('simpleCalculator', () => {
  test.each(testCases)(
    'returns $expected when $a and $b are used with $action',
    ({ a, b, action, expected }) => {
      expect(simpleCalculator({ a, b, action })).toBe(expected);
    },
  );
});
