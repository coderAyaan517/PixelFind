import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchGIF, fetchPhotos, fetchVideos } from '../api/mediaAPI';
import { setResults, setLoading, setError } from '../redux/features/searchSlice';
import ResultCard from './ResultCard';

const ResultGrid = () => {
    const dispatch = useDispatch();
    const { query, activeTab, results, loading, error } = useSelector(store => store.search);

    const getData = async () => {
        try {
            dispatch(setLoading());

            let data = [];
            if (activeTab === 'photos') {
                const response = await fetchPhotos(query);
                // This is called normalization
                data = response.results.map(item => ({
                    id: item.id,
                    type: 'photo',
                    title: item.alt_description,
                    thumbnail: item.urls.small,
                    src: item.urls.full,
                    url: item.links.html
                }));
            }

            if (activeTab === 'videos') {
                const response = await fetchVideos(query);
                data = response.videos.map(item => ({
                    id: item.id,
                    type: 'video',
                    title: item.user.name || 'video',
                    thumbnail: item.image,
                    src: item.video_files[0].link,
                    url: item.url
                }));
            }

            if (activeTab === 'gif') {
                const response = await fetchGIF(query);
                data = response.data.map(item => ({
                    id: item.id,
                    type: 'gif',
                    title: item.title,
                    thumbnail: item.images.downsized.url,
                    src: `https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExYzduYzJuZ3A2aG55MDZldndmampsYnRhbTl6dmVvMXA1aDZ2MWQ1cSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/${item.embed_url.split('/')[4]}/200w.gif`,
                    url: item.url
                }));
            }

            dispatch(setResults(data));
        } catch (err) {
            dispatch(setError(err.message));
        }
    }

    useEffect(() => {
        if (!query) return;
        getData();
    }, [query, activeTab]);

    if (error) return (
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10">
            <div className="rounded-2xl border border-red-400/20 bg-red-400/5 px-6 py-10 text-center">
                <h1 className="text-lg font-semibold text-red-300">Unable to load results</h1>
            </div>
        </div>
    )
    if (loading) return (
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10">
            <div className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 py-10 text-sm font-medium text-white/60">
                <span className="size-2 animate-pulse rounded-full bg-(--c3)" />
                Loading results
            </div>
        </div>
    )

    return (
        <div className='mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 pb-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-10 xl:grid-cols-4'>
            {results.map((item, index) => {
                return <div key={index}>
                    <ResultCard item={item} />
                </div>
            })}
        </div>
    )
}

export default ResultGrid;
