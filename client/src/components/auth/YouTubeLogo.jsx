import { Link } from "react-router-dom";

function YouTubeLogo() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-1.5"
      aria-label="YouTube"
    >
      <span className="flex h-7 w-10 items-center justify-center rounded-lg bg-red-600">
        <span className="ml-0.5 h-0 w-0 border-y-[6px] border-l-[9px] border-y-transparent border-l-white" />
      </span>

      <span className="text-2xl font-bold tracking-tight">YouTube</span>
    </Link>
  );
}

export default YouTubeLogo;
