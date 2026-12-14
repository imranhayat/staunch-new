import { createContext, useContext } from 'react';

/** True while a card shows its hover face (pointer over it, keyboard focus, or tapped open). */
export const CardOpenContext = createContext(false);

export function useCardOpen() {
  return useContext(CardOpenContext);
}
