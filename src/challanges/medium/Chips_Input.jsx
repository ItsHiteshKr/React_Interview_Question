import React, { useEffect, useState } from 'react'

const Chips_Input = () => {
    // const text = ["hello", "hii", "jiojj", "bhcghgv"];

    const [inputText, setInputText] = useState("");
    const [items, setItems] = useState([]);

    const createItems = (id, text) => ({
        id,
        text,
    })

    const AddItems = () => {

        if (inputText.trim() === '') {
            return;
        }

        setItems([
            ...items, createItems(Date.now(), inputText.trim())
        ])
        setInputText("");
    }

    const handleEnterKey = (event) => {
        if (event.key === 'Enter') {
            AddItems();
        }
    }

    useEffect(() => {

        if (inputText.trim() !== '') {
            document.addEventListener("keydown", handleEnterKey);
        }

    })

    const RemoveItem = (id) => {
        setItems((currentitem) => (
            currentitem.filter((item) => (item.id !== id))
        ))
    }

    return (
        <div className="relative mb-8 mt-1 flex w-full max-w-2xl flex-col items-center justify-center gap-3 px-4 sm:px-6">
            <h1 className="border-b-2 border-gray-600 pb-1 text-3xl font-bold">
                Chips Input Component
            </h1>

            <div className='w-full flex gap-1'>
                <input
                    type='text'
                    placeholder='Type & hit Enter'
                    className='border w-full focus:outline-1 py-1 px-1 rounded-sm'
                    value={inputText}
                    onChange={(event) => setInputText(event.target.value)}
                />
                <button className='bg-slate-300 border  rounded-md px-2'
                    onClick={AddItems}
                >
                    hit
                </button>
            </div>
            <p className='text-gray-400'>
                you can add chips by hit the "Enter" Key OR just click the Button 'hit'.
            </p>
            <div className='flex sm:flex-col md:flex-row items-start justify-start gap-2 flex-wrap'>
                {
                    items.length > 0 && (
                        items.map((item) => (
                            <div key={item.id}
                                className='flex flex-row items-center justify-center gap-2 bg-slate-300 text-black rounded-3xl px-3 py-1'
                            >
                                <p className='w-full'>
                                    {item.text}
                                </p>
                                <button
                                    onClick={() => RemoveItem(item.id)}
                                    className='text-red-600 text-xl flex pb-1 cursor-pointer'
                                >
                                    x
                                </button>
                            </div>
                        ))
                    )
                }
            </div>

        </div>
    )
}

export default Chips_Input