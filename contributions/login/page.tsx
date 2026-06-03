"use client";

import { verifyCode, verifyEmail } from "./verify";
import Head from "next/head";
import { useState, useEffect } from "react";
import { Roboto_Slab } from "next/font/google";
import { useRouter } from "next/navigation";
import Modal from "../components/Modal";
import { getCookieSession } from "../actions/auth";

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  variable: "--font-roboto-slab",
});


export default function Login() {
    const [showOTP, setOTP] = useState(false);
    const [email, setEmail] = useState("");
    const [code, setCode] = useState("");
    const [otpMessage, setOtpMessage] = useState("");
    const [emailError, setEmailError] = useState("");
    const [isEmailLoading, setIsEmailLoading] = useState(false);
    const [isVerifyLoading, setIsVerifyLoading] = useState(false);
    const router = useRouter();

    // Run a check as soon as the login page loads to see if the user is already authenticated
    useEffect(() => {
        // Fetch the secure HTTP-only cookie using your Server Action
        getCookieSession().then((session) => {
            if (session) router.push("/dashboardPage");
        });
    }, [router]);

    const handleEmailSubmit = async () => {
        if (isEmailLoading) return;

        // Basic email validation check
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setEmailError("Please enter a valid email address.");
            return;
        }

        setEmailError("");
        setIsEmailLoading(true);
        const result = await verifyEmail(email);
        setIsEmailLoading(false);
        if (result.success) {
            setOTP(true);
            setOtpMessage("");
            setCode("");
        } else {
            setEmailError(result.message);
        }
    };

    const handleVerifySubmit = async () => {
        if (isVerifyLoading) return;
        setIsVerifyLoading(true);
        let result = await verifyCode(email, code);
        setIsVerifyLoading(false);
        if (result == "OTP verified successfully! Redirecting to dashboard...") {
            setOtpMessage(result);
            router.push("/dashboardPage");
        } else {
            setOtpMessage(result);
        }
    };

    return (
        <>
            <Head>
                <title>Voyager — Signin</title>
                <meta name="description" content="Welcome to Voyager, your all-in-one project management and communication platform. Sign in to manage your projects and stay connected with your team."/>
    
            </Head>

            {/*Voyager main content, divided into a hero screen and signin form*/}
            <main className={`flex flex-col md:flex-row h-screen min-h-screen ${robotoSlab.className}`}>
                <div className= "grow flex p-12 flex-col h-full bg-cover bg-center bg-[url('/hero_bg.png')]">

                    {/*Hero*/}
                    <div className="flex flex-1 justify-center items-center flex-col text-center">
                        <p className="text-xs tracking-widest text-gray-300 mb-3 ">
                            Welcome to Voyager
                        </p>

                        <h1 className="text-3xl md:text-5xl font-medium text-white mb-5 leading-tight">
                            Manage your projects.<br />Stay connected.
                        </h1>
                        <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-sm">Voyager brings your projects and communications together in one place — so your team can focus on what matters.</p>
                        <br />
                    </div>

                        <p className="mt-auto text-xs md:text-lg mb-2 text-white text-center">© 2026 Voyager. All rights reserved.</p>

                </div>

                {/*Signin form, onclick will trigger otp modal with message "Please enter the OTP sent to [email]". */}
                {/*Email will be grabbed from emailInput. */}
                <div className="flex-1 flex-col justify-center items-center flex bg-zinc-50 text-center p-10">

                    <p className="text-4xl font-bold mb-6 text-black ">Signin</p>
                    <p className="text-2xl mb-2 text-gray-500 pb-10">Enter your email to continue.</p>

                    <input 
                        type="text" 
                        placeholder="example@email.com" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        onKeyDown={(e) => { if (e.key === 'Enter') handleEmailSubmit(); }}
                        autoCapitalize="none"
                        className="border border-gray-300 p-2 mb-2 placeholder:text-gray-500 text-black rounded-md" 
                    />
                    <button 
                        onClick={handleEmailSubmit} 
                        disabled={isEmailLoading}
                        className="bg-[#0087a7] rounded-md text-white p-2 hover:bg-[#006f8b] flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {isEmailLoading ? (
                            <>
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Loading ...
                            </>
                        ) : (
                            "Continue →"
                        )}
                    </button>
                    
                    {emailError && (
                        <p className="text-red-500 text-sm mt-4 font-medium">{emailError}</p>
                    )}

                </div>
            </main>


            {showOTP && (
                <Modal handleClick={() => {}}>
                    <p className="text-2xl font-bold mb-4 text-black text-center">Verify</p>
                        <p className= "text-gray-500 text-center pb-5">Please enter the OTP sent to {email}</p>
                        <input 
                            type="text" 
                            placeholder="XXXXXX" 
                            value={code} 
                            onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} 
                            onKeyDown={(e) => { if (e.key === 'Enter' && code.length === 6) handleVerifySubmit(); }}
                            inputMode="numeric"
                            pattern="[0-9]*"
                            maxLength={6}
                            autoCapitalize="none"
                            className="border border-gray-300 p-2 mb-2 placeholder:text-gray-500 text-black rounded-md" 
                        />
                        <button 
                            onClick={handleVerifySubmit} 
                            disabled={isVerifyLoading || code.length !== 6}
                            className="bg-[#0087a7] rounded-md text-white p-2 hover:bg-[#006f8b] flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isVerifyLoading ? (
                                <>
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Checking...
                                </>
                            ) : (
                                "Verify"
                            )}
                        </button>
                        <p className={`text-center pt-5 ${otpMessage.includes("Incorrect") ? "text-red-500" : "text-gray-500"}`} id="otp-message">{otpMessage}</p>
                    </Modal>
            )}
            </>
        




    );
}