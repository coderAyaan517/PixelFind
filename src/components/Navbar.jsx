import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="sticky top-0 z-50 border-b border-white/10 bg-(--c1)/90 backdrop-blur-xl">
            <div className="mx-auto flex min-h-18 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
                <Link className="group flex shrink-0 items-center gap-2 text-xl font-bold tracking-tight sm:text-2xl" to='/'>
                    <img
                        className="size-9 rounded-xl border border-white/10"
                        src="/favicon.svg"
                        alt=""
                    />
                    <span>PixelFind</span>
                </Link>
                <div className="flex items-center rounded-xl border border-white/10 bg-white/5 p-1">
                    <Link className="rounded-lg px-3 py-2 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white sm:px-4" to='/'>Search</Link>
                    <Link className="rounded-lg px-3 py-2 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white sm:px-4" to='/collection'>Collection</Link>
                </div>
            </div>
        </nav>
    )
}

export default Navbar;
