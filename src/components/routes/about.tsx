import { Link } from '~/components/ui/link';

export function About() {
  return (
    <div className="grid place-items-center h-screen">
      <div className="flex flex-col gap-4 items-center">
        <div className="text-2xl font-bold">About Page</div>
        <Link href="/">Back to Home</Link>
      </div>
    </div>
  );
}
