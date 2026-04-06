import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import TodoList from "./todolist";

export default async function DashboardPage() {
    const session = await auth();

    const formatUserName = (name: string | null | undefined) => {
        if (!name) return "User";
        const [firstName] = name.split(" ");
        return firstName.charAt(0).toUpperCase() + firstName.slice(1);
    }

    const todos = await prisma.todo.findMany({
        where: { userId: session?.user?.id },
        orderBy: { createdAt: "desc" }
    })

    return (
        <div className="flex-1 max-w-2xl w-full mx-auto">
            <h1 className="text-3xl font-bold text-main">Welcome Back, {formatUserName(session?.user?.name)}!</h1>
            <TodoList todos={todos} />
        </div>
    );
}