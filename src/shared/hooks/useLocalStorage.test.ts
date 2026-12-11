import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { useLocalStorage } from './useLocalStorage.ts';

const key = 'test:saved-locations';

type Action = { type: 'add'; city: string } | { type: 'remove'; city: string };

function reducer(cities: string[], action: Action): string[] {
  if (action.type === 'add') {
    return [...cities, action.city];
  }

  return cities.filter((city) => city !== action.city);
}

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  cleanup();
  localStorage.clear();
});

it('uses the initial state when storage is empty', () => {
  const { result } = renderHook(() => useLocalStorage(key, reducer, ['Tbilisi']));

  expect(result.current[0]).toEqual(['Tbilisi']);
});

it('saves a change and restores it on a new mount', () => {
  const firstMount = renderHook(() => useLocalStorage(key, reducer, []));

  act(() => {
    firstMount.result.current[1]({ type: 'add', city: 'Batumi' });
  });

  expect(localStorage.getItem(key)).toBe(JSON.stringify(['Batumi']));
  firstMount.unmount();

  const secondMount = renderHook(() => useLocalStorage(key, reducer, []));

  expect(secondMount.result.current[0]).toEqual(['Batumi']);
});

it('restores an empty list after the last city is removed', () => {
  localStorage.setItem(key, JSON.stringify(['Batumi']));
  const firstMount = renderHook(() => useLocalStorage(key, reducer, ['Tbilisi']));

  expect(firstMount.result.current[0]).toEqual(['Batumi']);

  act(() => {
    firstMount.result.current[1]({ type: 'remove', city: 'Batumi' });
  });

  expect(localStorage.getItem(key)).toBe('[]');
  firstMount.unmount();

  const secondMount = renderHook(() => useLocalStorage(key, reducer, ['Tbilisi']));

  expect(secondMount.result.current[0]).toEqual([]);
});

it('falls back to the initial state when stored JSON is invalid', () => {
  localStorage.setItem(key, '{broken json');

  const { result } = renderHook(() => useLocalStorage(key, reducer, ['Tbilisi']));

  expect(result.current[0]).toEqual(['Tbilisi']);
});
