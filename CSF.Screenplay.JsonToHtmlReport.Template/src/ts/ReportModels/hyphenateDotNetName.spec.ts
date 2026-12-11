import { expect, test } from 'vitest';
import { hyphenateDotNetName } from './hyphenateDotNetName';

test('The name-hyphenation function should return a hyphenated name if it looks like a .NET type name', () => {
    const initialName = 'Foo.Bar.Baz';
    expect(hyphenateDotNetName(initialName)).toBe('Foo.\u00adBar.\u00adBaz');
})


test('The name-hyphenation function should return its input unaltered if it doesn\'t look like a .NET type name', () => {
    const initialName = 'Not actually.A.NET.Name';
    expect(hyphenateDotNetName(initialName)).toBe('Not actually.A.NET.Name');
})

test('The name-hyphenation function should return null if its input is null', () => {
    expect(hyphenateDotNetName(null)).toBeNull();
})