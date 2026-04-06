"use client";
import { useState, useTransition } from "react";
import { signIn } from "next-auth/react";
import { FaGithub } from "react-icons/fa";

export default function LoginPage() {
    const [isPending, startTransition] = useTransition();
    const [emailError, setEmailError] = useState<boolean>(false);
    const [emailErrorMessage, setEmailErrorMessage] = useState<string>("");

    const handleEmailChange = () => {
        if(emailError) {
            setEmailError(false);
            setEmailErrorMessage("");
        };
    }

    const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        const formData: FormData = new FormData(e.currentTarget);
        const email: string = formData.get("email") as string;

        if(!email) {
            setEmailError(true);
            setEmailErrorMessage("Email is required");
            return;
        }

        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setEmailError(true);
            setEmailErrorMessage("Invalid email format");
            return;
        }
        
        startTransition(async () => {
            try {
                const result = await signIn("resend", { 
                    email, 
                    callbackUrl: "/dashboard", 
                    redirect: false 
                });

                if (result?.error) {
                    setEmailError(true);
                    setEmailErrorMessage("Failed to send link. Check console.");
                } else {
                    alert("Check your email!");
                }
            } catch (error) {
                setEmailError(true);
                setEmailErrorMessage("Something went wrong.");
            }
        });
    }

    return (
        <div className="flex-1 flex flex-col justify-center">
            <form onSubmit={handleLogin} noValidate className="mx-auto max-w-md bg-medium rounded-lg p-6 border-border-main border">
                <h1 className="text-2xl font-bold font-mono">Login</h1>
                <hr className="border-border-main my-2"/>
                <input 
                    type="email"
                    name="email"
                    autoComplete="email"
                    className={`dark-input w-full p-2 outline-none mb-2 transition-colors ${emailError 
                        ? "border-error text-error focus:border-error" 
                        : "border-border-main focus:border-primary"
                    }`}
                    placeholder="name@your-email.com" 
                    onChange={handleEmailChange}
                />
                {emailError && <h2 className="text-error font-mono">{emailErrorMessage}</h2>}
                <button type="submit" className="w-full mt-2 p-2 rounded bg-primary text-main font-bold hover:bg-primary-hover hover:cursor-pointer duration-100">Login With Email</button>
                <div className="flex my-1 items-center">
                    <hr className="border-border-main my-4 flex-1"/>
                    <span className="mx-4 font-mono text-subtle">Or Login With</span>
                    <hr className="border-border-main my-4 flex-1"/>
                </div>
                <div className="flex gap-2">
                    <button 
                        type="button" 
                        onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
                        className="bg-light py-2 border rounded border-border-main flex-1 font-bold flex justify-center gap-2 hover:bg-light-hover hover:cursor-pointer duration-100"
                    >
                        <svg 
                            version="1.1" 
                            xmlns="http://www.w3.org/2000/svg" 
                            viewBox="0 0 48 48" 
                            className="block w-5 h-5"
                        >
                            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                            <path fill="none" d="M0 0h48v48H0z" />
                        </svg>
                        <span>Google</span>
                    </button>
                    <button 
                        type="button" 
                        onClick={() => signIn("github", { callbackUrl: "/dashboard" })}
                        className="bg-light py-2 border rounded border-border-main flex-1 font-bold flex justify-center gap-2 hover:bg-light-hover hover:cursor-pointer duration-100"
                    >
                        <FaGithub className="block w-5 h-5"/>
                        <span>Github</span>
                    </button>
                </div>
            </form>
        </div>
    )
}