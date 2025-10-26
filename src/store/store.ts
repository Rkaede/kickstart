import { proxy } from 'valtio';

export type State = {
  counter: number;
};

export const state = proxy<State>({
  counter: 0,
});
