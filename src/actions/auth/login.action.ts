import { firebase } from "@/firebase/config";
import { defineAction } from "astro:actions";
import { z } from "astro:schema";
import { signInWithEmailAndPassword, type AuthError } from "firebase/auth";

export const loginUser = defineAction({
    accept: 'form',
    input: z.object({
        email: z.string().email(),
        password: z.string(),
        remember_me: z.boolean().optional()
    }),
    handler: async ({ email, password, remember_me }, { cookies }) => {

        
        if(remember_me){
                cookies.set('email', email, {
                    expires: new Date( Date.now() + 1000 * 60 * 60 * 24 * 365),
                    path: '/'
                });
            } else {
                cookies.delete('email', {
                    path: '/'
                })
            }

        try {
            const user = await signInWithEmailAndPassword(firebase.auth, email, password);
            console.log(user);
            
            return {
                uid: user.user.uid,
                email: user.user.email,
                displayName: user.user.displayName
            }
        } catch (error) {
            const firebaseError = error as AuthError;
            
            
            if(firebaseError.code === 'auth/invalid-credential'){
                    throw new Error('Email o Contraseña incorrectas')
                }

           
            throw new Error('Auxilio!!, algo salió mal')
        }


      
    }
})