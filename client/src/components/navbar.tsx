import { Link } from "react-router";
import { PlusIcon } from "lucide-react";

const Navbar = () => {
  return (
    <header className="bg-base-300 border-b border-base-content/10">
      <div className="mx-auto max-w-6xl p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-[#00FF9D] font-mono tracking-tight">
            ThinkBoard
          </h1>
          <div className="flex items-center gap-4">
            <Link
              to={"/create"}
              className="btn btn-primary opacity-90 hover:opacity-100 rounded-2xl transition-transform duration-200 ease-out hover:-translate-y-1.25"
            >
              <PlusIcon className="size-5 text-black" />
              <span className="text-black">New Note</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
export default Navbar;
