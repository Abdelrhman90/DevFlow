import Image from "next/image";
import Link from "next/link";
import Theme from "./Theme";

const Navbar = ({}) => {
  return (
    <nav className="flex-between background-light800_dark200 fixed z-50 w-full p-6 dark:shadow-none sm:px-12">
      <Link href="/" className="flex flex-center gap-1">
        <Image
          src="/images/site-logo.svg"
          width={23}
          height={23}
          alt="Devflow Logo"
        />
        <p className="h2-bold font-space-grotesk text-dark-100 dark:text-light-900 max-sm:hidden">
          Dev<span className="text-primary-500">Flow</span>
        </p>
      </Link>

      <p>Global Search</p>

      <p>
        <Theme />
      </p>
    </nav>
  );
};

export default Navbar;
