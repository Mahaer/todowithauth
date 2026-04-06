import Link from "next/link";

export default function Home() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center">      
      <section className="max-w-xl m-auto w-full border border-border-main bg-medium p-8 rounded-2xl text-center">
        <h1 className="text-3xl font-bold text-main mb-4">Todo App With Auth</h1>
        <p className="text-subtle font-mono text-sm leading-relaxed mb-6">
          This is a simple todo application that allows you to manage your tasks with authentication. 
          Please log in to your account to start managing your todos.
        </p>
        <div className="flex flex-col items-center gap-4">
          <Link 
            href="/login" 
            className="px-9 py-3 text-lg rounded bg-primary text-main font-bold hover:bg-primary-hover hover:cursor-pointer duration-100"
          >Login</Link>
        </div>
      </section>
    </div>
  );
}