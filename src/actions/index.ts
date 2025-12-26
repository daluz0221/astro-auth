import { loginUser, loginWithGoogle, logOut, registerAction } from "./auth";



export const server = {
    // Actions
    registerAction,
    logOut,
    loginUser,
    loginWithGoogle
}