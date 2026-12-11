import React, { useState } from 'react'

const Transfer_List = () => {

    const items = ["USA", "UAE", "India", "Australia", "Canada"];
    const [leftSideitem, setLeftSideItem] = useState(items);
    const [rightsideitem, setRightSideItem] = useState([]);

    const [selectedLeftItems, setSelectedLeftItems] = useState([]);
    const [selectedRightItems, setSelectedRightItems] = useState([]);

    const AlltoRight = () => {
        // All items go to Right Side
        setRightSideItem(items);
        console.log("rightitem");
        console.log(items);
        // Update Left Side
        setLeftSideItem([]);

    }

    const SelectedToRight = () => {
        if (selectedLeftItems.length <= 0) {
            return;
        }
        // set Right Side Items
        setRightSideItem((currentrightside) => [...currentrightside, ...selectedLeftItems]);
        console.log("rightitem");
        console.log(selectedLeftItems);

        // Update Left Side Items
        setLeftSideItem((current) => (
            current.filter((item) => !selectedLeftItems.includes(item)
            )
        ))

        setSelectedLeftItems([]);

    }

    const SelectedToLeft = () => {
        if (selectedRightItems.length <= 0) {
            return;
        }

        // Set Left Side Items
        setLeftSideItem((current) => [...current, ...selectedRightItems]);
        console.log("leftitem");
        console.log(selectedRightItems);

        // Updat  Right Side Items
        setRightSideItem((current) =>
            current.filter((item) => !selectedRightItems.includes(item)
            )
        );


        setSelectedRightItems([]);
    }


    const AlltoLeft = () => {
        // All Items go to  left Side
        setLeftSideItem(items);
        console.log("rightitem");
        console.log(items);
        // Updat eleft Side
        setRightSideItem([]);
    }



    return (
        <div className="relative mb-8 mt-1 flex w-full max-w-2xl flex-col items-center justify-center gap-3 px-4 sm:px-6">
            <h1 className="border-b-2 border-gray-600 pb-1 text-3xl font-bold">
                Transfer List Component
            </h1>

            <div className='flex flex-row gap-1'>
                {/* Left side */}
                <div className='border h-500px w-300px flex flex-col items-start px-2 py-3 gap-3 h-50 w-40'>
                    {
                        leftSideitem.length > 0 && (
                            leftSideitem.map((leftitems, id) => (
                                <div key={id} className='flex gap-1'>
                                    <input
                                        id={leftitems}
                                        type='checkbox'
                                        checked={selectedLeftItems.includes(leftitems)}
                                        onChange={() => {
                                            setSelectedLeftItems((prevSelected) =>
                                                prevSelected.includes(leftitems) ?
                                                    prevSelected.filter((item) => item !== leftitems) :
                                                    [...prevSelected, leftitems]
                                            )
                                        }}
                                    />
                                    <p>{leftitems}</p>
                                </div>
                            ))

                        )
                    }
                </div>
                <div className=' flex flex-col justify-center gap-1 '>
                    <button className={`border px-1 bg-gray-300 ${leftSideitem.length > 0 ? 'cursor-pointer' : ' cursor-not-allowed opacity-25'}`}
                        onClick={AlltoRight}
                    >
                        allToRight
                    </button>
                    <button className={`border px-1 bg-gray-300 
                    ${selectedLeftItems.length > 0 ? 'cursor-pointer' : ' cursor-not-allowed opacity-25'}`}
                        onClick={SelectedToRight}
                    >
                        selectToRight
                    </button>
                    <button className={`border px-1 bg-gray-300  
                    ${selectedRightItems.length > 0 ? 'cursor-pointer' : ' cursor-not-allowed opacity-25'}`}
                        onClick={SelectedToLeft}
                    >
                        selectToLeft
                    </button>

                    <button className={`border px-1 bg-gray-300 
                    ${rightsideitem.length > 0 ? 'cursor-pointer' : ' cursor-not-allowed opacity-25'}`}
                        onClick={AlltoLeft}
                    >
                        allToLeft
                    </button>

                </div>
                {/* Right Side */}
                <div className='border min-h-500px min-w-300px flex flex-col items-start px-2 py-3 gap-3 h-50 w-40'>
                    {
                        rightsideitem.length > 0 && (
                            rightsideitem.map((rightitems, id) => (
                                <div key={id} className='flex gap-1'>
                                    <input
                                        type='checkbox'
                                        id={rightitems}
                                        checked={selectedRightItems.includes(rightitems)}
                                        onChange={() => {
                                            setSelectedRightItems((prevSelected) =>
                                                prevSelected.includes(rightitems) ?
                                                    prevSelected.filter((item) => item !== rightitems) :
                                                    [...prevSelected, rightitems]
                                            )
                                        }}
                                    />
                                    <p>{rightitems}</p>
                                </div>
                            ))

                        )
                    }
                </div>
            </div>
        </div >
    )
}

export default Transfer_List