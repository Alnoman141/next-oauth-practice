import { auth } from "@/auth"
import Link from "next/link"
import Image from "next/image"
import SignOut from "./SignOut"
import SignIn from "./SignIn"

export default async function Header() {
  const session = await auth()

  return (
    <header className="flex items-center justify-between p-4 bg-gray-800 text-white">
      <h1 className="text-2xl font-bold">My App</h1>
      <nav>
        {session ? (
          <div className="flex items-center space-x-4">
            <Image
              src={session.user.image}
              alt={session.user.name}
              width={32}
              height={32}
              className="rounded-full"
            />
            <span>{session.user.name}</span>
            <SignOut />
          </div>
        ) : (
          <SignIn />
        )}
      </nav>
    </header>
  )
}
