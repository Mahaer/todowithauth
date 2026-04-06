import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "./lib/db";
import { Resend } from "resend";

const resend = new Resend(process.env.EMAIL_SERVER_PASSWORD);

export const { handlers, auth, signIn, signOut } = NextAuth({
    adapter: PrismaAdapter(prisma),
    providers: [
        GitHub({ allowDangerousEmailAccountLinking: true }), 
        Google({ allowDangerousEmailAccountLinking: true }),
        {
            id: "resend",
            type: "email",
            name: "Resend",
            async sendVerificationRequest({ identifier: email, url }) {
                const { error } = await resend.emails.send({
                    from: process.env.EMAIL_FROM || "onboarding@resend.dev",
                    to: [email],
                    subject: "Magic Link Login",
                    html: `
                        <div style="font-family: sans-serif; padding: 20px;">
                            <h1>Login to your App</h1>
                            <p>Click the button below to sign in.</p>
                            <a href="${url}" style="background: #000; color: #fff; padding: 10px 20px; border-radius: 5px; text-decoration: none;">Login Now</a>
                            <p style="margin-top: 20px; font-size: 12px; color: #888;">If you didn't request this, you can ignore it.</p>
                        </div>
                    `,
                });

                if (error) {
                    throw new Error("Resend error: " + JSON.stringify(error));
                }
            },
            options: {}
        },
    ],
    session: {
        strategy: "jwt",
    },
    secret: process.env.BETTER_AUTH_SECRET,
    pages: {
        signIn: "/login"
    },
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.id as string; 
            }
            return session;
        }
    }
})
