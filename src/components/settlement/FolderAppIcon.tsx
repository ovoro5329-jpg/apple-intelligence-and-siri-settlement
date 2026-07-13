import { Link } from "@tanstack/react-router";

interface FolderAppIconProps {
  label?: string;
  to?: string;
}

/**
 * Faithful recreation of the iOS home-screen "Apple Intelligence" folder icon:
 * a soft lavender rounded-square tile with a blue outlined folder, labelled
 * beneath. Tapping it opens the protected claims folder.
 */
export function FolderAppIcon({
  label = "Apple Intelligence",
  to = "/admin",
}: FolderAppIconProps) {
  return (
    <Link
      to={to}
      className="group inline-flex flex-col items-center gap-3 focus:outline-none"
      aria-label={`Open ${label} folder`}
    >
      <span
        className="flex h-32 w-32 items-center justify-center rounded-[28px] shadow-lift transition-transform duration-200 group-hover:-translate-y-1 group-active:scale-95 md:h-36 md:w-36"
        style={{
          background: "linear-gradient(160deg, #eef0fb 0%, #e3e6f7 100%)",
          border: "1px solid rgba(60,70,150,0.08)",
        }}
      >
        <svg
          viewBox="0 0 100 100"
          className="h-[62%] w-[62%]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M14 32c0-5 4-9 9-9h16.5c2 0 3.9.8 5.3 2.2l4.5 4.5c1.4 1.4 3.3 2.2 5.3 2.2H77c5 0 9 4 9 9v27c0 5-4 9-9 9H23c-5 0-9-4-9-9V32z"
            stroke="#2f6be0"
            strokeWidth="7"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="text-lg font-medium text-foreground/90 md:text-xl">
        {label}
      </span>
    </Link>
  );
}
