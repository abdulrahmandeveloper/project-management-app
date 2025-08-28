import { SidebarLinkProps } from "@/(components)/Sidebar/sidebar.interface";
import Link from "next/link";
import { usePathname } from "next/navigation";

const SidebarLink = ({ href, icon: Icon, label }: SidebarLinkProps) => {
  const pathname = usePathname();
  const isActive =
    pathname === href || (pathname === "/" && href === "/dashboard");

  return (
    <Link href={href} className="w-full">
      <div
        className={`relative flex cursor-pointer items-center gap-3 transition-colors hover:bg-gray-200 ${isActive ? "bg-gray-200 text-white" : ""} justify-start px-8 py-3`}
      >
        {isActive && (
          <div className="absolute top-0 left-0 h-[100%] w-[7.5px] bg-blue-500" />
        )}
        <Icon className="h-6 w-6 text-gray-800"></Icon>
        <span className={`font-medium text-gray-800`}>{label}</span>
      </div>
    </Link>
  );
};

export default SidebarLink;
