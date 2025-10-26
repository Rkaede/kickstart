import { useSnapshot } from 'valtio';
import { dec, inc, state } from '../../store';
import { Button } from '../ui/button';

export function Home() {
  return (
    <div className="grid place-items-center h-screen">
      <div className="flex flex-col gap-4 items-center">
        <div className="text-2xl font-bold">Frontend AI Starter</div>
        <Counter />
      </div>
    </div>
  );
}

function Counter() {
  const snap = useSnapshot(state);
  return (
    <div className="grid grid-cols-3 gap-2 items-center">
      <Button onClick={dec}>-</Button>
      <div className="text-4xl font-bold text-center">{snap.counter}</div>
      <Button onClick={inc}>+</Button>
    </div>
  );
}
