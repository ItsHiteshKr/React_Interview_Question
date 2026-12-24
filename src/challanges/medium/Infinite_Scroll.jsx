import React, { useState, useEffect, useRef } from 'react'
import axios from 'axios'

const Infinite_Scroll = () => {


    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [data, setData] = useState([]);
    const [pageNumber, setPageNumber] = useState(1);
    const [hasMore, setHasMore] = useState(false);
    const observerTarget = useRef(null);

    const fetchData = async () => {

        try {
            setLoading(true);
            setError(null);

            const config = {
                headers: {
                    'Content-Type': 'application/json',
                },
            };

            const response = await axios.get(   // const {data} likh sakte the 
                `https://jsonplaceholder.typicode.com/photos?_page=${pageNumber}&_limit=10`, config
            )
            // console.log('API response:', response.data)
            // console.log('API response:', response.status)
            // console.log('API response:', response.headers)
            setData((prevData) => [...prevData, ...response.data]);

            // console.log('API response by data:', data)
            // setData((prev) => [...prev, ...data]);
            setHasMore(response.data.length > 0);
        }
        catch (err) {
            setError(err.message);
        }
        finally {
            setLoading(false);
        }

    }

    useEffect(() => {
        fetchData();
    }, [pageNumber])

    // useEffect(() => {
    //     if (loading || !hasMore || error || !observerTarget.current) {
    //         return;
    //     }

    //     const observer = new IntersectionObserver(([entry]) => {
    //         if (entry.isIntersecting) {
    //             observer.unobserve(entry.target);
    //             setPageNumber((page) => page + 1);
    //         }
    //     });

    //     observer.observe(observerTarget.current);
    //     return () => observer.disconnect();
    // }, [loading, hasMore, error, data.length]);

    const loadMOre = () => {
        if (!loading && hasMore) {
            setPageNumber((page) => page + 1);
        }
    }


    return (
        <div className="relative mb-8 mt-1 flex w-full max-w-2xl flex-col items-center justify-center gap-3 px-4 sm:px-6">
            <h1 className="border-b-2 border-gray-600 pb-1 text-3xl font-bold">
                Infinite Scroll(Online) Component
            </h1>

            {error && <div className="text-red-600 flex flex-col gap-1 justify-center items-center ">
                <p>Error: {error}</p>
                <p className='text-gray-500'>Please connect to internet.</p>
            </div>}

            <div className="flex flex-col items-center justify-center gap-3 py-4 px-6 w-full overflow-y-auto">
                {
                    data.map((item, id) => (
                        <div key={id} className="flex flex-col items-center justify-center gap-3 py-4 px-6 bg-blue-300 rounded-md shadow-lg w-full border ">
                            <img src={item.thumbnailUrl} alt={item.title}
                                loading="lazy"
                                className="w-20 h-20 rounded-full"
                            />
                            <p>
                                {item.title}
                            </p>
                        </div>
                    ))
                }
                {/* <div ref={observerTarget} className="h-1 w-full" /> */}
            </div>

            {loading && <p className="text-gray-600" role="status">Loading...</p>}

            {
                !hasMore && !loading && <p className="text-gray-600" role="status">No more data to load.</p>
            }
            {data.length > 0 &&
                <button
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer"
                    onClick={loadMOre}
                >
                    more
                </button>
            }


        </div>
    )
}

export default Infinite_Scroll