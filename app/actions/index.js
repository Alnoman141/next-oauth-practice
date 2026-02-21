"use server"

import { signIn, signOut } from "@/auth"

export const doSignOut = async () => {
  await signOut()
}

export const doSignIn = async (provider) => {
  const providerName = await provider.get("provider")

  await signIn(providerName, { callbackUrl: "http://localhost:3000" })
}

export const doSignInWithCredentials = async (email, password) => {
  try {
    const response = await signIn("credentials", {
      email,
      password,
      redirect: false,
    })

    if (!response || response.error) {
      throw new Error(response?.error || "Login failed")
    }

    return response
  } catch (error) {
    throw new Error("An error occurred during sign-in")
  }
}
