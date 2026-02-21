"use client"

import { doSignOut } from "../actions"

export default function SignOut() {
  return (
    <form action={doSignOut}>
      <button
        type="submit"
        className="px-3 py-1 bg-red-500 rounded hover:bg-red-600"
      >
        Sign Out
      </button>
    </form>
  )
}
