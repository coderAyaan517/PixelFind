import { useDispatch, useSelector } from "react-redux";
import { clearCollection } from "../redux/features/collectionSlice";
import CollectionCard from "../components/CollectionCard";

const CollectionPage = () => {
    const dispatch = useDispatch();
    const collection = useSelector(state => state.collection.items);

    return (
        <div className="mx-auto min-h-[calc(100vh-4.5rem)] max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
            {collection.length > 0 ?
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-white/40">Saved media</p>
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Your Collection</h2>
                    </div>

                    <button
                        onClick={() => dispatch(clearCollection())}
                        className="w-full rounded-xl border border-(--c3)/20 bg-(--c3)/10 px-5 py-3 text-base font-semibold text-(--c3) transition hover:bg-(--c3)/20 active:scale-95 sm:w-auto"
                    >
                        Clear Collection
                    </button>
                </div> :
                <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 px-6 py-20 text-center">
                    <h2 className="text-2xl font-bold text-white/80 sm:text-4xl">Collection is Empty</h2>
                </div>
            }

            <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4'>
                {collection.map((item, index) => {
                    return <div key={index} className="shrink-0">
                        <CollectionCard item={item} />
                    </div>
                })}
            </div>
        </div>
    )
}

export default CollectionPage;
