"use server"
import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import { revalidatePath } from "next/cache"

export async function createTodo(formData: FormData) {
    const session = await auth()
    if (!session?.user?.id) {
        throw new Error("Unauthorized")
    }

    const title = formData.get("task") as string
    if (!title || !title.trim()) return;

    await prisma.todo.create({
        data: {
            title,
            userId: session.user.id,
        },
    })

    revalidatePath("/dashboard")
}

export async function toggleTodo(id: string, isCompleted: boolean) {
    await prisma.todo.update({
        where: { id },
        data: { isCompleted: !isCompleted },
    })
    revalidatePath("/dashboard")
}

export async function deleteTodo(id: string) {
    await prisma.todo.delete({
        where: { id },
    });
    revalidatePath("/dashboard");
}