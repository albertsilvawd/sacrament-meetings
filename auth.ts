import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { neon } from '@neondatabase/serverless';
import { authConfig } from './auth.config';

const sql = neon(process.env.DATABASE_URL!);

const LoginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(8),
});

type BishopricUser = {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
};

async function getUserByEmail(email: string): Promise<BishopricUser | null> {
  const rows = await sql`
    SELECT id, name, email, password_hash AS "passwordHash"
    FROM users
    WHERE email = ${email}
  `;
  return (rows[0] as BishopricUser | undefined) ?? null;
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  session: { strategy: 'jwt' },
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsed = LoginSchema.safeParse(credentials);
        if (!parsed.success) {
          return null;
        }

        const user = await getUserByEmail(parsed.data.email);
        if (!user) {
          return null;
        }

        const passwordsMatch = await bcrypt.compare(parsed.data.password, user.passwordHash);
        if (!passwordsMatch) {
          return null;
        }

        // Never return the password hash to the session
        return { id: String(user.id), name: user.name, email: user.email };
      },
    }),
  ],
});