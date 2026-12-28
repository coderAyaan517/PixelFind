import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "../redux/features/searchSlice";

const Tabs = () => {
    const tabs = ['photos', 'videos', 'gif'];

    const dispatch = useDispatch();
    const activeTab = useSelector(state => state.search.activeTab);

    return (
        <div className="mx-auto max-w-7xl px-4 pb-5 pt-7 sm:px-6 sm:pb-6 sm:pt-9 lg:px-10">
            <div className="inline-flex max-w-full items-center gap-1 rounded-xl border border-white/10 bg-white/5 p-1" role="tablist">
                {tabs.map((tab, index) => {
                    return (
                        <button 
                            onClick={() => dispatch(setActiveTab(tab))}
                            key={index}
                            className={`${activeTab === tab ? 'bg-(--c2) text-(--c4) shadow-sm' : 'text-white/60 hover:bg-white/10 hover:text-white'} min-w-24 rounded-lg px-4 py-2.5 text-sm font-semibold uppercase transition active:scale-95 sm:text-base`}
                        >
                            {tab}
                        </button>
                    )
                })}
            </div>
        </div>
    )
}

export default Tabs;
