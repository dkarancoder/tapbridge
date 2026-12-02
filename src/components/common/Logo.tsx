
import { Link } from "react-router-dom";
import { cn } from "../../utils/cn";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  asLink?: boolean;
}

export const LogoMark = ({ className }: { className?: string }) => (
  <img
    src="/images/logo.png"
    alt="TapBridge"
    className={cn("h-9 w-9 object-contain", className)}
  />
);

export const Logo = ({
  className,
  showTagline = false,
  asLink = true,
}: LogoProps) => {
  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <img
        src="/images/logo.png"
        alt="TapBridge"
        className="h-10 w-10 object-contain"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-semibold tracking-tight text-white">
          Tap<span className="text-silver-gradient">Bridge</span>
        </span>
        {showTagline && (
          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.28em] text-zinc-500">
            Connect. Tap. Review.
          </span>
        )}
      </span>
    </span>
  );

  if (!asLink) return content;

  return (
    <Link to="/" aria-label="TapBridge home" className="inline-flex">
      {content}
    </Link>
  );
};
