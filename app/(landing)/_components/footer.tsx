import { Logo } from "@/components/shared/logo";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full px-[5%] border-t z-20">
      <div className="max-w-7xl h-30 flex flex-col md:flex-row justify-center md:justify-between items-center gap-2 mx-auto">
        <div className="flex items-center gap-2">
          <Logo variant="full" />
          <span className="space-x-2">
            <span className="text-sm text-muted-foreground">by</span>
            <Link
              href="https://github.com/kishanraj-singh"
              target="_blank"
              className="text-primary font-semibold cursor-pointer"
            >
              Kishan Raj Singh
            </Link>
          </span>
        </div>

        <div>
          <span className="text-sm text-muted-foreground">
            © 2026 Trueback. Open Source under MIT.
          </span>
        </div>
      </div>
    </footer>
  );
}
