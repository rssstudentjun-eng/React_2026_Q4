import { useEffect, useReducer } from 'react';

function readStoredState<State>(key: string, initialState: State): State {
  try {
    const stored = localStorage.getItem(key);
    return stored === null ? initialState : (JSON.parse(stored) as State);
  } catch {
    return initialState;
  }
}

export function useLocalStorage<State, Action>(
  key: string,
  reducer: (state: State, action: Action) => State,
  initialState: State,
) {
  const [state, dispatch] = useReducer(reducer, initialState, (fallback) =>
    readStoredState(key, fallback),
  );

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {}
  }, [key, state]);

  return [state, dispatch] as const;
}
