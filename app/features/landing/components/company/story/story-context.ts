import { createContext, useContext } from 'react';

export interface StoryState {
  close: () => void;
  open: (id: string) => void;
  openId: string | null;
  /** True once the ring has settled and the chapter books answer to hover, focus and tap. */
  ready: boolean;
}

export const StoryContext = createContext<StoryState>({
  close: () => {},
  open: () => {},
  openId: null,
  ready: false,
});

export function useStory() {
  return useContext(StoryContext);
}
