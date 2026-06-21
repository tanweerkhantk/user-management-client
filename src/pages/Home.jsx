import { useEffect, useState } from "react"
import { getUsers, deleteUser} from "../service/userApi"
import { Link } from "react-router-dom"


const Home = () => {

  const [users, setUsers] = useState([])

  const fetchUsers = async () => {
    const res = await getUsers()
    setUsers(res.data)
  }

    useEffect(() => {
    fetchUsers()
  }, [])

  const remove = async(id) => {
    await deleteUser(id)
    fetchUsers()
  }


  return (
    <div className="max-w-7xl mx-auto mt-10 px-5">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-blue-500 text-white p-6 text-2xl font-bold">User List</div>
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Contact</th>
              <th className="p-4">Address</th>
              <th className="p-4">Role</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {
              users.map(user=>(
                <tr key={user._id} className="border-b hover:bg-gray-50 text-center">
                  <td className="p-4">{user.username}</td>
                  <td className="p-4">{user.email}</td>
                  <td className="p-4">{user.contact}</td>
                  <td className="p-4">{user.address}</td>
                  <td><span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
                    {user.role}
                    </span></td>
                    <td className="space-x-2">
                      <div className="flex gap-3">
                           <Link to={`/edit/${user._id}`} 
                           className="px-4 py-2 rounded-lg bg-linear-to-r from-emerald-500
                           to-green-600 text-white font-medium shadow-md hover:scale-105
                           transition-all duration-200">Edit</Link>
                      <button onClick={() => remove(user._id)} 
                      className="px-4 py-2 rounded-lg bg-linear-to-r from-red-500
                           to-purple-600 text-white font-medium shadow-md hover:scale-105
                           transition-all duration-200">Delete</button>
                      </div>
                     
                    </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Home