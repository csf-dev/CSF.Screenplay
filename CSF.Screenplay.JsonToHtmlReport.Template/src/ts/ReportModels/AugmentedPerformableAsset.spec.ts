import {test,expect,describe} from 'vitest';
import { AugmentedPerformableAsset } from './AugmentedPerformableAsset';
import { PerformableAsset } from '../ReportLoader';

// This is a small base64 encoded PNG
const base64Image = 'iVBORw0KGgoAAAANSUhEUgAAAAgAAAAIAQMAAAD+wSzIAAAABlBMVEX///+/v7+jQ3Y5AAAADklEQVQI12P4AIX8EAgALgAD/aNpbtEAAAAASUVORK5CYII';

describe('The augmented performable asset', () => {
    const getMinimalAsset : () => PerformableAsset = () => ({ContentType: 'image/png', Name: 'Test-image.png', Path: 'images/Test-image.png', Summary: 'This is a test image', Data: null});

    test('should return its path from getUrl if it has one', () => {
        const sut = new AugmentedPerformableAsset({...getMinimalAsset()});
        expect(sut.getUrl()).toBe('images/Test-image.png');
    });

    test('should return a path identifier from getUrl if it has Data', () => {
        const sut = new AugmentedPerformableAsset({...getMinimalAsset(), Path: null, Data: base64Image});
        const result = sut.getUrl();
        expect(result).not.toBe('images/Test-image.png');
        expect(result).not.toBeNull();
    });

    test('should return the same path identifier from getUrl used twice if it has Data', () => {
        const sut = new AugmentedPerformableAsset({...getMinimalAsset(), Path: null, Data: base64Image});
        const result1 = sut.getUrl();
        const result2 = sut.getUrl();
        expect(result1).toEqual(result2);
    });

    test('should return different path identifiers from getUrl used twice if it has Data and the URL is revoked between retrievals', () => {
        const sut = new AugmentedPerformableAsset({...getMinimalAsset(), Path: null, Data: base64Image});
        const result1 = sut.getUrl();
        sut.revokeUrl();
        const result2 = sut.getUrl();
        expect(result1).not.toEqual(result2);
    });

    test.for([
        ['image/jpeg'],
        ['image/png'],
        ['image/gif'],
        ['image/webp'],
        ['image/avif'],
        ['image/bmp'],
        ['image/x-icon'],
        ['image/vnd.microsoft.icon']
    ])('should return true from isImageType if the content type is %s', ([type]) => {
        const sut = new AugmentedPerformableAsset({...getMinimalAsset(), ContentType: type});
        expect(sut.isImageType).toBe(true);
    });

    test('should return false from isImageType if the content type is text/plain', () => {
        const sut = new AugmentedPerformableAsset({...getMinimalAsset(), ContentType: 'text/plain'});
        expect(sut.isImageType).toBe(false);
    });
});