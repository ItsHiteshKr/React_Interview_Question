import React, { useState } from 'react'


const Chess_Board = () => {

    const [selectedbox, setSelectedBox] = useState();

    const HandleClick = () => {

    }
    return (
        <div className="relative mb-8 mt-1 flex w-full max-w-2xl flex-col items-center justify-center gap-3 px-4 sm:px-6">
            <h1 className="border-b-2 border-gray-600 pb-1 text-3xl font-bold">
                Chips Input Component
            </h1>

            <div>
                {Array.from({ length: 8 }).map((_, rowindex) => (
                    <div key={rowindex} className='flex'>
                        {Array.from({ length: 8 }).map((_, colindex) => (
                            <div key={colindex} className='flex border mx-1 my-1 items-center justify-center h-12 w-12'>
                                <p
                                    className={`text-gray-100 w-full h-full text-center ${(rowindex + colindex) % 2 !== 0 ? ' bg-gray-100' : 'bg-black'} `}

                                    onClick={HandleClick}
                                    onChange={(event) => setSelectedBox(event.target.id)}
                                >{rowindex}{colindex}</p>

                            </div>
                        ))
                        }
                    </div>
                ))
                }
            </div>
        </div >
    )
}

export default Chess_Board