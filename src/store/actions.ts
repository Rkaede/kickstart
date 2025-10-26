import { state } from './store';

export function inc() {
  state.counter++;
}

export function dec() {
  state.counter--;
}
