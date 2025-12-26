import { firebase } from "@/firebase/config";
import { defineAction } from "astro:actions";
import { z } from "astro:schema";
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile, type AuthError } from "firebase/auth";


 export const registerAction = defineAction({
        accept: 'form',
        input: z.object({
            name: z.string().min(2),
            email: z.string().email(),
            password: z.string().min(6),
            remember_me: z.boolean().optional(),
        }),
        handler: async (input, context) => {

            const {name, email, password, remember_me } = input;
            const { cookies } = context;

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

            //Creación de usuario
            try {
                
                const user = await createUserWithEmailAndPassword( firebase.auth, email, password );
                if(!firebase.auth.currentUser){
                    throw new Error('Auxilio!!, algo salió mal') 
                }
                // Actualizar el nombre (display name)
                updateProfile(firebase.auth.currentUser, {
                    displayName: name
                });

                // Verificar el correo electrónico
                await sendEmailVerification( firebase.auth.currentUser, {
                    //URL donde se va a redireccionar cuando el usuario confirme correo
                    url: `${ import.meta.env.WEBSITE_URL }/protected?emailVerified?true`
                })

                return {
                    uid: user.user.uid,
                    email: user.user.email,
                    displayName: user.user.displayName
                };


            } catch (error) {
                const firebaseError = error as AuthError;

                if(firebaseError.code === 'auth/email-already-in-use'){
                    throw new Error('El correo ya está en uso')
                }
                throw new Error('Auxilio!!, algo salió mal')
            }
            
        }
    })