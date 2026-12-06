import { describe, test, expect } from 'vitest';
import { AugmentedIdentifierAndNameModel } from './AugmentedIdentifierAndNameModel';

describe('The identifier/name model', () => {
    test('should return \'No name\' from getHyphenatedName if the name is null', () => {
        const sut = new AugmentedIdentifierAndNameModel({Name: null, Id: null, IsGeneratedId: true});
        expect(sut.getHyphenatedName()).toBe('No name');
    });

    test('should return null from getHyphenatedId if the ID is null', () => {
        const sut = new AugmentedIdentifierAndNameModel({Name: null, Id: null, IsGeneratedId: true});
        expect(sut.getHyphenatedId()).toBeNull();
    });

    test('should return false from hasDistinctId if the ID is generated', () => {
        const sut = new AugmentedIdentifierAndNameModel({Name: 'Foo', Id: 'Bar', IsGeneratedId: true});
        expect(sut.hasDistinctId).toBe(false);
    });

    test('should return false from hasDistinctId if the ID is the same as the name', () => {
        const sut = new AugmentedIdentifierAndNameModel({Name: 'Foo', Id: 'Foo', IsGeneratedId: false});
        expect(sut.hasDistinctId).toBe(false);
    });

    test('should return true from hasDistinctId if the ID differs from the name and it\' not generated', () => {
        const sut = new AugmentedIdentifierAndNameModel({Name: 'Foo', Id: 'Bar', IsGeneratedId: false});
        expect(sut.hasDistinctId).toBe(true);
    });
});
