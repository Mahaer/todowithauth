import Link from "next/link"

export default function NotFound() {
    return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-dark p-4">
        <h1 className="text-4xl font-bold text-main mb-2">404 - Not Found</h1>
        <p className="text-subtle font-mono text-sm">The page you are looking for does not exist.</p>
        <Link href="/" className="mt-6 text-main border border-border-main px-4 py-2 rounded-full bg-medium hover:bg-light hover:cursor-pointer transition-bg duration-100">Go back home</Link>
    </div>
    )
}