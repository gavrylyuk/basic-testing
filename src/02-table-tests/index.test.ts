// Uncomment the code below and write your tests
import { simpleCalculator, Action } from './index';

const validTestCases = [
  { a: 5, b: 3, action: Action.Add, expected: 8 },
  { a: 10, b: 4, action: Action.Subtract, expected: 6 },
  { a: 6, b: 7, action: Action.Multiply, expected: 42 },
  { a: 20, b: 5, action: Action.Divide, expected: 4 },
  { a: 2, b: 3, action: Action.Exponentiate, expected: 8 },
];

const invalidTestCases = [
  { a: 2, b: 3, action: '%' },
  { a: 5, b: 5, action: 'unknown' },
  { a: '2', b: 3, action: Action.Add },
  { a: 2, b: '3', action: Action.Subtract },
  { a: 'foo', b: 'bar', action: Action.Multiply },
];

describe('simpleCalculator', () => {
  test.each(validTestCases)(
    'returns $expected when $a and $b are used with $action',
    ({ a, b, action, expected }) => {
      expect(simpleCalculator({ a, b, action })).toBe(expected);
    },
  );
  test.each(invalidTestCases)(
    'returns null for invalid arguments a=$a, b=$b or wrong action=$action',
    ({ a, b, action }) => {
      expect(simpleCalculator({ a, b, action })).toBeNull();
    },
  );
});
