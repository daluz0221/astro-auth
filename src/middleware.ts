import type { MiddlewareNext } from "astro";
import { defineMiddleware } from "astro:middleware";
import { firebase } from "./firebase/config";

const privateRoutes = ['/protected'];
const notAuthenticatedRoutes = ['/login', '/register']

// `context` and `next` are automatically typed
export const onRequest = defineMiddleware(({url, locals, request, redirect}, next) => {

    const isLoggein = !!firebase.auth.currentUser;
    const user = firebase.auth.currentUser;

    locals.isLoggedIn = isLoggein;
    if(user){
        locals.user = {
            avatar: user.photoURL ?? '',
            email: user.email!,
            name: user.displayName ?? '',
            emailVerified: user.emailVerified
        }
    }

    if(!isLoggein && privateRoutes.includes(url.pathname)) {
        // afecta a todas las páginas, mejor aqui que en la página
        return redirect('/');
    }

    if (isLoggein && notAuthenticatedRoutes.includes(url.pathname)){
        return redirect('/');
    }

    return next();
});


