'use client'
import { motion, AnimatePresence } from "framer-motion";
import { IoLogoGithub, IoLogoGoogle, IoLogoFacebook } from "react-icons/io5";
import Link from "next/link";
export default function Register() {
    return (
        <main>
            <div className="h-screen bg-linear-to-b  from-20% from-surface to-background flex flex-col justify-center items-center">
                <div className="
            
    bg-white/[0.05]
    backdrop-blur-2xl

    border border-white/20
    rounded-3xl
    shadow-[0_8px_32px_rgba(0,0,0,0.37)]
    p-8
                w-fit
                h-fit px-16 py-10 flex flex-col justify-center items-center">
                    <div className="flex flex-col mb-10 flex flex-col gap-3">
                        <h1 className="text-5xl font-bold text-center">Deploy<span className="text-primary">Watch</span></h1>
                        <p className="text-muted">Welcome to the future of deployment monitoring</p>
                    </div>

                    <div>
                        <form className="flex flex-col gap-3 flex-col">

                            <Input label="Username" type="text" />
                            <Input label="Email" type="email" />
                            <Input label="Password" type="password" />
                            <Input label="Confirm Password" type="password" />
                            <div className="flex justify-end">
                                <text className="cursor-pointer">Forgot Password?</text>
                            </div>
                            <motion.button whileTap={{ scale: 0.9 }} whileHover={{ scale: 1.05 }} transition={{ duration: 0.8 }} className="w-full bg-primary text-text py-5 rounded-2xl mt-5 cursor-pointer" type="submit">Register</motion.button>
                            <div className="flex justify-center">
                                <text>Already have an account?<Link href="/auth/login"> Login</Link></text>
                            </div>
                            <div className="flex mx-auto gap-4 p-4 px-6 bg-surface rounded-2xl w-fit hover:bg-white/20 cursor-pointer transition duration-700">
                                <IoLogoGoogle color="white" size={24} />
                                <text>Continue with Google</text>
                            </div>
                        </form>
                    </div>
                </div>

            </div>
        </main>
    )
}

const Input = ({ label, type }: { label: string, type: string }) => {
    return (
        <div className="flex flex-col gap-1">
            <label htmlFor="">{label}</label>
            <motion.input whileHover={{ scale: 1.02 }} className="bg-gray-700 rounded-md text-black focus:ring-primary  transition duration-900 ease-in-out px-5 py-3 w-[320px] lg:w-[380px] text-text" type={type} />
        </div>
    )
}