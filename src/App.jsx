import { Link } from "react-router-dom"

function App() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-r from-pink-300 via-purple-300 to-blue-300">
      <h1 className="text-5xl font-bold text-white mb-6">Welcome to TwinkTo 🚀</h1>
      <div className="space-x-4">
        <Link to="/login" className="bg-white px-4 py-2 rounded shadow hover:bg-gray-200">Login</Link>
        <Link to="/home" className="bg-white px-4 py-2 rounded shadow hover:bg-gray-200">Home</Link>
        <Link to="/explore" className="bg-white px-4 py-2 rounded shadow hover:bg-gray-200">Explore</Link>
        <Link to="/profile" className="bg-white px-4 py-2 rounded shadow hover:bg-gray-200">Profile</Link>
      </div>
    </div>
  )
}

export default App
