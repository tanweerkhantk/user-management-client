import { Link } from "react-router-dom"

const Nav = () => {
  return (
    <nav className="bg-linear-to-r from-blue-500 to-indigo-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-3xl font-bold text-white">
        User Management Using Mern Full Stack
        </Link>
        <Link to="/create" className="bg-white px-5 py-2 rounded font-semibold hover:bg-gray-100">
          Create User
        </Link>
      </div>
    </nav>
  )
}

export default Nav