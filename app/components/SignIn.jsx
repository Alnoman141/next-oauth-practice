"use client";

import { doSignIn } from "../actions";

export default function SignIn(){
    return (
        <form action={ doSignIn }>
            <button
                type="submit"
                name="provider"
                value="google"
                className="px-3 py-1 bg-green-500 rounded hover:bg-green-600"
            >
                Sign In with Google
            </button>

            <button
                type="submit"
                name="provider"
                value="github"
                className="px-3 py-1 bg-gray-500 rounded hover:bg-gray-600 ml-2"
            >
                Sign In with GitHub
            </button>
        </form>
    );
}