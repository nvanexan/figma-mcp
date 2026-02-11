import {describe, it, expect} from 'vitest';
import {isVisible, stripMetadata} from '../../src/transformers/filter.js';

describe('isVisible', () => {
  it('returns true for visible nodes', () => {
    expect(isVisible({visible: true, type: 'FRAME'})).toBe(true);
  });

  it('returns true when visible is undefined (default visible)', () => {
    expect(isVisible({type: 'FRAME'})).toBe(true);
  });

  it('returns false for visible: false', () => {
    expect(isVisible({visible: false})).toBe(false);
  });

  it('returns false for opacity: 0', () => {
    expect(isVisible({opacity: 0})).toBe(false);
  });

  it('returns true for non-zero opacity', () => {
    expect(isVisible({opacity: 0.5})).toBe(true);
  });

  it('returns false for SLICE type', () => {
    expect(isVisible({type: 'SLICE'})).toBe(false);
  });

  it('returns true for FRAME type', () => {
    expect(isVisible({type: 'FRAME'})).toBe(true);
  });
});

describe('stripMetadata', () => {
  it('removes pluginData', () => {
    const result = stripMetadata({id: '1', pluginData: {foo: 'bar'}});
    expect(result).toEqual({id: '1'});
  });

  it('removes sharedPluginData', () => {
    const result = stripMetadata({id: '1', sharedPluginData: {}});
    expect(result).toEqual({id: '1'});
  });

  it('removes exportSettings', () => {
    const result = stripMetadata({id: '1', exportSettings: [{format: 'PNG'}]});
    expect(result).toEqual({id: '1'});
  });

  it('removes componentPropertyDefinitions', () => {
    const result = stripMetadata({id: '1', componentPropertyDefinitions: {}});
    expect(result).toEqual({id: '1'});
  });

  it('preserves normal properties', () => {
    const input = {id: '1', name: 'Test', type: 'FRAME', fills: []};
    expect(stripMetadata(input)).toEqual(input);
  });

  it('removes multiple metadata keys at once', () => {
    const result = stripMetadata({
      id: '1',
      pluginData: {},
      sharedPluginData: {},
      exportSettings: [],
      name: 'Keep',
    });
    expect(result).toEqual({id: '1', name: 'Keep'});
  });
});
