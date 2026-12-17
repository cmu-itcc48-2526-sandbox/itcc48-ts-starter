import { add } from '../src/smoke';

test('add', () => {
    expect(add(2,3)).toBe(5);
});