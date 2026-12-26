import React, { useState } from 'react'

const Advanced_Counter = () => {

    const [count, setCount] = useState(0);
    const [delaytime, setDelayTime] = useState(1000);
    const [counterNumber, setCounterNumber] = useState(1);
    const [upperLimit, setUpperLimit] = useState(1000);
    const [lowerLimit, setLowerLimit] = useState(-1000);
    const [asyncIncreaseLoading, setAsynIncreasecLoading] = useState(false);
    const [asyncDecreaseLoading, setAsyncDecreaseLoading] = useState(false);

    // change handler for counter number
    const ChangeCountNumber = (e) => {
        const num = Number(e.target.value);
        if (num > 100) {
            setCounterNumber(100);
        }
        else if (num < 1) {
            setCounterNumber(1);
        } else {
            setCounterNumber(num);
        }
    }
    // lower limit change handler
    const ChangeLowerLimit = (e) => {
        const lowerlmt = Number(e.target.value);
        if (lowerlmt > -7) {
            setLowerLimit(-7);
        }
        else if (lowerlmt < -1000) {
            setLowerLimit(-1000);
        } else {
            setLowerLimit(lowerlmt);
        }
    }
    // Upper limit change handler
    const ChangeUpperLimit = (e) => {
        const upperlmt = Number(e.target.value);
        if (upperlmt > 1000) {
            setUpperLimit(1000);
        }
        else if (upperlmt < 1) {
            setUpperLimit(1);
        } else {
            setUpperLimit(upperlmt);
        }
    }

    // Decrease count handler
    const decreaseCount = () => {
        const newCount = count - counterNumber;
        if (newCount >= lowerLimit) {
            setCount(newCount);
        }
    }

    // Increase count handler
    const increaseCount = () => {
        const newCount = count + counterNumber;
        if (newCount <= upperLimit) {
            setCount(newCount);
        }
    }
    // Async Decrease count handler
    const AsyncdecreaseCount = () => {
        setAsyncDecreaseLoading(true);


        setTimeout(() => {
            const newCount = count - counterNumber;

            if (newCount >= lowerLimit) {
                setCount(newCount);
            }
            setAsyncDecreaseLoading(false);
        }, Number(delaytime));
    }

    // Async Increase count handler
    const AsyncincreaseCount = () => {
        setAsynIncreasecLoading(true);

        setTimeout(() => {
            const newCount = count + counterNumber;
            if (newCount <= upperLimit) {
                setCount(newCount);
            }
            setAsynIncreasecLoading(false);
        }, Number(delaytime));

    }

    // reset counters handler
    const ResetCounters = () => {
        setCount(0);
        setDelayTime(1000);
        setCounterNumber(1);
        setUpperLimit(1000);
        setLowerLimit(-1000);
    }

    return (
        <div className="relative mb-8 mt-1 flex flex-col items-center justify-center gap-3 px-4 sm:px-6">
            <h1 className="border-b-2 border-gray-600 pb-1 text-3xl font-bold">
                Advanced Counter Component
            </h1>

            <p
                className=' font-bold text-3xl'
            >{count}</p>

            {/* Normal Counter */}
            <div>
                <button
                    className="mr-2 rounded bg-slate-100 px-4 py-1 font-bold text-xl text-black border round-sm hover:bg-slate-200 cursor-pointer"
                    onClick={decreaseCount}
                >
                    -
                </button>
                <button
                    className="mr-2 rounded bg-slate-100 px-4 py-1 font-bold text-xl text-black border round-sm hover:bg-slate-200 cursor-pointer"
                    onClick={increaseCount}
                >
                    +
                </button>
            </div>

            {/* Async Counter */}
            <div>
                <button
                    className={`mr-2 rounded bg-slate-100 px-4 py-1 font-semibold text-xl text-black border round-sm hover:bg-slate-200 
                        ${asyncDecreaseLoading ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                    onClick={AsyncdecreaseCount}
                    disabled={asyncDecreaseLoading}
                >
                    -  Async
                </button>
                <button
                    className={`mr-2 rounded bg-slate-100 px-4 py-1 font-semibold text-xl text-black border round-sm hover:bg-slate-200 
                    ${asyncIncreaseLoading ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                    onClick={AsyncincreaseCount}
                    disabled={asyncIncreaseLoading}
                >
                    + Async
                </button>
            </div>

            {/* Delay, Counter Number, Upper Limit, Lower Limit */}
            <div className='flex flex-col items-center justify-center  gap-3 text-2xl'>
                <div className='flex gap-2'>
                    <p>Delay: </p>
                    <input
                        type='range'
                        className='border w-20 px-1'
                        min={1000}
                        max={3000}
                        step={1000}
                        value={delaytime}
                        onChange={(e) => setDelayTime(e.target.value)}
                    />
                    <p>
                        {delaytime / 1000} s
                    </p>
                </div>
                <div className='flex gap-2'>
                    <p>Increment/Decrement by: </p>
                    <input
                        type='text'
                        className='border w-20 px-1'
                        min={1}
                        max={100}
                        value={counterNumber}
                        onChange={ChangeCountNumber}
                    />
                </div>
                <div className='flex gap-2'>
                    <p>Lower Limit: </p>
                    <input
                        type='text'
                        className='border w-20 px-1'
                        min={-1000}
                        max={1000}
                        value={lowerLimit}
                        onChange={ChangeLowerLimit}
                    />
                </div>
                <div className='flex gap-2'>
                    <p>Upper Limit: </p>
                    <input
                        type='text'
                        className='border w-20 px-1'
                        min={-1000}
                        max={1000}
                        value={upperLimit}
                        onChange={ChangeUpperLimit}
                    />
                </div>
                <button
                    className="rounded bg-slate-100 px-4 py-1 font-semibold text-xl text-black border round-sm hover:bg-slate-200 cursor-pointer mt-2"
                    onClick={ResetCounters}
                >
                    Reset
                </button>
            </div>
        </div>
    )
}

export default Advanced_Counter