import React, { useState, useEffect } from 'react'
import axios from 'axios'

const Infinite_Scroll = () => {


    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [data, setData] = useState([])
    const [pageNumber, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    const fetchData = async () => {

        try {
            setLoading(true);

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





    return (
        <div className="relative mb-8 mt-1 flex w-full max-w-2xl flex-col items-center justify-center gap-3 px-4 sm:px-6">
            <h1 className="border-b-2 border-gray-600 pb-1 text-3xl font-bold">
                Infinite Scroll(Online) Component
            </h1>

            {loading && <p className="text-gray-600">Loading...</p>}
            {error && <div className="text-red-600 flex flex-col gap-1 justify-center items-center ">
                <p>Error: {error}</p>
                <p className='text-gray-500'>Please connect to internet.</p>
            </div>}

            {
                !loading && !error && (
                    <div className="flex flex-col items-center justify-center gap-3 py-4 px-6 w-full overflow-y-auto">
                        {
                            data.map((item, id) => (
                                <div key={id} className="flex flex-col items-center justify-center gap-3 py-4 px-6 bg-blue-300 rounded-md shadow-lg w-full border ">
                                    <img src={item.thumbnailUrl} alt={item.title} className="w-20 h-20 rounded-full" />
                                    <p>
                                        {item.title}
                                    </p>
                                </div>
                            ))
                        }
                    </div>
                )
            }

        </div>
    )
}

export default Infinite_Scroll