
import Header from "../components/Header"

import LoginForm from "../components/LoginForm"

export default function LoginPage() {

  return (
    <div>
      <Header />
      <div className="w-100 m-auto mt-10 p-6 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-4">Login Page</h1>
        <p className="mb-4">Please sign in to access the application.</p>
        <LoginForm />
      </div>
    </div>
  )
}
