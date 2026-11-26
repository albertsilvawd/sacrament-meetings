import type { NextAuthConfig } from 'next-auth';

// Leader-only pages: /meetings/new and /meetings/[id]/edit
function isLeaderRoute(pathname: string): boolean {
  return pathname === '/meetings/new' || /^\/meetings\/[^/]+\/edit\/?$/.test(pathname);
}

export const authConfig = {
  pages: {
    signIn: '/login',
  },
  providers: [],
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = Boolean(auth?.user);

      if (isLeaderRoute(nextUrl.pathname)) {
        // Returning false redirects to /login
        return isLoggedIn;
      }

      if (isLoggedIn && nextUrl.pathname === '/login') {
        return Response.redirect(new URL('/meetings', nextUrl));
      }

      return true;
    },
  },
} satisfies NextAuthConfig;