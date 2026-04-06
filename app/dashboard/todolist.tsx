"use client"
import { RiDeleteBinLine } from "react-icons/ri";
import { createTodo, toggleTodo, deleteTodo } from "@/app/actions/todo";
import { Todo } from "@/generated/prisma";
import { useTransition } from "react";

export default function TodoList({ todos }: { todos: Array<Todo> }) {
    const [isPending, startTransition] = useTransition();

    const handleDelete = (id: string) => {
        startTransition(async () => {
            await deleteTodo(id);
        });
    };

    return (
        <>
            <p className="text-subtle font-mono text-lg mb-10">Total Items: {todos.length}</p>
            <form action={createTodo} noValidate className="flex gap-4">
                <input 
                    type="text" 
                    name="task"
                    autoComplete="off"
                    spellCheck="false"
                    autoCorrect="off"
                    placeholder="Add a new task..."
                    className="font-mono flex-1 border-2 bg-medium rounded border-border-main p-2 focus:border-primary outline-none placeholder:text-subtle"
                />
                <button type="submit" className="bg-primary px-6 rounded hover:bg-primary-hover transition-bg duration-100 hover:cursor-pointer font-mono font-bold text-xl">Add</button>
            </form>
            <hr className="mb-4 mt-8 border-border-main"/>
            {todos.length === 0 ? (
                <p className="text-center text-subtle font-mono mt-10">No tasks yet. Add one above!</p>
            ) : (
                <div className="space-y-3">
                    {todos.map(todo => (
                        <div key={todo.id} className="flex gap-2 bg-medium border-2 rounded-xl border-border-main px-4 py-2 items-center">
                            <button 
                                onClick={async () => await toggleTodo(todo.id, todo.isCompleted)} 
                                className={`w-8 h-8 border-2 border-border-main rounded bg-dark hover:cursor-pointer relative active:scale-90 ${todo.isCompleted
                                    ? 'hover:bg-primary-hover hover:border-primary-hover bg-primary border-primary after:content-[""] after:absolute after:top-[5%] after:left-[32%] after:w-3 after:h-5 after:border-r-3 after:border-b-3 after:border-main after:rotate-45'
                                    : 'hover:bg-medium active:shadow-inner active:border-muted'
                                }`}
                            ></button>
                            <h2 className="font-mono flex-1 font-bold text-lg text-main">
                                <span className={`relative inline-block px-1 ${todo.isCompleted 
                                    ? "text-subtle after:content-[''] after:absolute after:h-0.5 after:w-full after:top-1/2 after:left-0 after:bg-subtle" 
                                    : ""
                                }`}>{todo.title}</span>
                            </h2>
                            <button 
                                onClick={() => handleDelete(todo.id)} 
                                className="bg-light w-8 h-8 border-2 rounded border-border-main hover:border-error hover:bg-error/20 hover:text-error hover:cursor-pointer transition-all duration-100 text-xl flex justify-center items-center active:scale-90"
                            >
                                {isPending 
                                    ? "..." 
                                    : <RiDeleteBinLine/>
                                }
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
}