import React, { useState } from 'react'

const Otp_validate = () => {

    const SchemaOtp = (id, num, created_at, expire_at) => ({
        id,
        num,
        created_at,
        expire_at
    })

    const genegateOtp = () => {

    }

    const [phoneNumber, setPhoneNUmber] = useState("");
    const [userEmail, setUserEmail] = useState("");

    const [generatePhoneOtp, setGeneratedPhoneOTP] = useState("");
    const [generateEmailOtp, setGenerateEmailOTP] = useState("");

    const [isphoneOtpsend, setPhoneotpSend] = useState(false);
    const [isEmailOtpsend, setEmailOtpSend] = useState(false);

    const [phoneNumberOtp, setPhoneNUmberOtp] = useState("");
    const [userEmailotp, setUserEmailOtp] = useState("");

    const validatePhoneNumber = (number) => {
        if (number.trim() === "") {
            throw "please Insert Number";

        }
        const temp = Number(number);


    }

    const ValidateEmail = (email) => {
        if (email.trim() === "") {
            throw "please Insert Number";

        }



    }
    const SendPnoneOtp = () => {

    }

    const SendEmailOtp = () => {

    }

    const ValidatePhoneOtp = (otp) => {

        if (otp.expire_at < Date.now()) {
            throw "Your Otp has Expired"
        }
    }

    const ValidateEmailOtp = (otp) => {
        if (otp.expire_at < Date.now()) {
            throw "Your Otp has Expired"
        }
    }

    return (
        <div className="relative mb-8 mt-1 flex w-full max-w-2xl flex-col items-center justify-center gap-3 px-4 sm:px-6">
            <h1 className="border-b-2 border-gray-600 pb-1 text-3xl font-bold">
                OTP validate Component
            </h1>

            <div className='w-full flex flex-col items-start justify-center gap-1.5'>
                {/* Email Part */}
                <div className='gap-0 w-full '>
                    <label className='text-xl '>Enter Your Email<span className='text-red-500'>*</span></label>
                    <div className='flex gap-6 w-full '>
                        <input
                            type='text'
                            placeholder='enter Your Email'
                            className='border pl-1 py-1 w-full rounded-md'
                            value={userEmail}
                            onChange={(e) => setUserEmail(e.target.value)}
                        />

                        <button className={` border rounded-md  px-2 py-1
                            ${userEmail.length > 0 ? 'cursor-pointer bg-blue-400 text-gray-200' : 'cursor-not-allowed opacity-45 bg-gray-300 text-gray-800 '} `}
                            onClick={SendEmailOtp}
                        >
                            send
                        </button>
                    </div>

                    {isEmailOtpsend && (
                        <div className='flex gap-6 w-full mt-3'>
                            <input
                                type='text'
                                placeholder='enter Your Email Otp'
                                className='border pl-1 py-1 w-full rounded-md'
                                value={userEmailotp}
                                onChange={(e) => setUserEmailOtp(e.target.value)}
                            />

                            <button className={` border rounded-md  px-2 py-1
                                ${userEmailotp.length > 0 ? 'cursor-pointer bg-green-400 text-gray-200' : 'cursor-not-allowed opacity-45 bg-gray-300 text-gray-800 '} `}
                                onClick={ValidateEmailOtp}
                            >
                                validate
                            </button>
                        </div>
                    )
                    }
                </div>

                {/* Phone Number Part */}

                <div className='gap-0 w-full'>
                    <label className='text-xl '>Enter Your Phone No.<span className='text-red-500'>*</span></label>
                    <div className='flex gap-6 w-full '>
                        <input
                            type='text'
                            placeholder='enter Your Phone No.'
                            className='border pl-1 py-1 w-full rounded-md'
                            value={phoneNumber}
                            onChange={(e) => setPhoneNUmber(e.target.value)}
                        />
                        <button className={` border rounded-md  px-2 py-1
                            ${phoneNumber.length > 0 ? 'cursor-pointer bg-blue-400 text-gray-200' : 'cursor-not-allowed opacity-45 bg-gray-300 text-gray-800 '} `}
                            onClick={SendPnoneOtp}
                        >
                            send
                        </button>
                    </div>

                    {isphoneOtpsend &&
                        <div>
                            <label className='text-md '>Enter Your Phone Otp<span className='text-red-500'>*</span></label>
                            <div className='flex gap-6 w-full '>
                                <input
                                    type='text'
                                    placeholder='Enter Your Phone No.'
                                    className='border pl-1 py-1 w-full rounded-md'
                                    value={phoneNumberOtp}
                                    onChange={(e) => setPhoneNUmberOtp(e.target.value)}
                                />
                                <button className={` border rounded-md  px-2 py-1
                                    ${phoneNumber.length > 0 ? 'cursor-pointer bg-green-400 text-gray-200' : 'cursor-not-allowed opacity-45 bg-gray-300 text-gray-800 '} `}
                                    onClick={ValidatePhoneOtp}
                                >
                                    Validate
                                </button>
                            </div>
                        </div>

                    }
                </div>


            </div>
        </div>
    )
}

export default Otp_validate