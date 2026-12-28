import { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/features/searchSlice";

const SearchBar = () => {
    const [text, setText] = useState('');

    const dispatch = useDispatch();

    const searchHandler = (e) => {
        e.preventDefault();
        dispatch(setQuery(text));
        setText('');
    }

    return (
        <section className="border-b border-white/5 bg-(--c1)">
            <div className="mx-auto max-w-7xl px-4 pb-5 pt-8 sm:px-6 sm:pb-7 sm:pt-12 lg:px-10">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-white/50">Discover your next visual</p>
                <h1 className="mb-6 max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                    Search the internet for inspiration.
                </h1>
            </div>
            <form 
                onSubmit={searchHandler}
                className="mx-auto flex max-w-7xl flex-col gap-3 px-4 pb-8 sm:flex-row sm:items-center sm:gap-3 sm:px-6 lg:px-10"
            >
                <input 
                    onChange={(e) => setText(e.target.value)}
                    className="h-14 w-full rounded-xl border border-white/10 bg-white/10 px-5 text-base text-white outline-none transition placeholder:text-white/45 focus:border-white/30 focus:bg-white/10 focus:ring-4 focus:ring-white/5 sm:text-lg"
                    value={text} type="text" placeholder="Search anything..." required
                />

                <button className="h-14 shrink-0 rounded-xl bg-(--c2) px-7 text-base font-bold text-(--c4) outline-none transition hover:brightness-110 active:scale-[0.98] sm:text-lg">
                    Search
                </button>
            </form>
        </section>
    )
}

export default SearchBar;
