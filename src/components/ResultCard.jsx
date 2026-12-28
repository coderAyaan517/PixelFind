import { useDispatch } from "react-redux";
import { addCollection } from '../redux/features/collectionSlice';

const ResultCard = ({ item }) => {
    const dispatch = useDispatch();

    return (
        <article className="group relative h-72 w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl shadow-black/20">
            <a className="block h-full" href={item.url} target='_blank'>
                {item.type === 'photo' ? <img className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105" src={item.src} alt="" /> : ''}
                {item.type === 'video' ? <video className="h-full w-full object-cover object-center" src={item.src} autoPlay></video> : ''}
                {item.type === 'gif' ? <img className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105" src={item.src} alt="" /> : ''}
            </a>

            <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 px-4 pb-4 pt-20 bg-linear-180 from-transparent via-black/50 to-black text-white">
                <h2 className="max-h-14 flex-1 overflow-hidden text-sm font-semibold leading-5 text-white/90">
                    {item.title}
                </h2>

                <button 
                    onClick={() => dispatch(addCollection(item))}
                    className="shrink-0 rounded-lg border border-white/10 bg-(--c2) px-3 py-2 text-sm font-bold text-(--c4) transition hover:brightness-110 active:scale-95"
                >
                    Save
                </button>
            </div>
        </article>
    )
}

export default ResultCard;
