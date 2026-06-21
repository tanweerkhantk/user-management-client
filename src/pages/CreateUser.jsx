import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { createUser } from "../service/userApi"


const CreateUser = () => {

  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    username:"",
    email: "",
    contact: "",
    address: "",
    role: ""
  })

  const change = e =>{
    setForm({
    ...form, 
    [e.target.name]:e.target.value
  })
  } 


  const submit = async(e) => {
    e.preventDefault()

    try {
      setLoading(true)
      console.log("Form Data:", form)
      const response = await createUser(form)
      console.log("Created User:", response.data)
    navigate("/")
    } catch (error) {
      console.log("Api Error ", 
        error.response?.data || error.message)
      alert(
        error.response?.data?.message  || "Error"
      )
    } finally{
      setLoading(false)
    }
  }
  return (
    <Form 
    title="Create User" 
    form={form} 
    change={change} 
    submit={submit}
    loading={loading}
    />
  )
}

function Form ({
  title,
  form,
  change,
  submit, 
  loading
}) {
  return(
   <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 py-10">
    <div className="max-w-xl mx-auto bg-white shadow-2xl rounded-3xl p-8 border border-gray-100">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-gray-800">{title}</h1>
        <p className="text-gray-500 mt-2">
          Create a new user account
        </p>
      </div>
      <form onSubmit={submit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Usename</label>
          <input className="w-full px-4 py-3 rounded-xl border border-gray-300
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200" 
          name="username" placeholder="Enter Username"
          value={form.username}
          onChange={change}/>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
          <input className="w-full px-4 py-3 rounded-xl border border-gray-300
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200" 
          name="email" placeholder="Enter Email"
          value={form.email}
          onChange={change}/>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Number</label>
          <input className="w-full px-4 py-3 rounded-xl border border-gray-300
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200" 
          name="contact" placeholder="Enter Contact Number"
          value={form.contact}
          onChange={change}/>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
          <input className="w-full px-4 py-3 rounded-xl border border-gray-300
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200" 
          name="address" placeholder="Enter Address"
          value={form.address}
          onChange={change}/>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Role</label>
           <select className="w-full px-4 py-3 rounded-xl border border-gray-300
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200" 
          name="role" placeholder="Enter Address"
          value={form.role}
          onChange={change}>
            <option value="">Select Role</option>
            <option value="User">User</option>
            <option value="Admin">Admin</option>
            <option value="Manager">Manager</option>
          </select>
        </div>

         <button className="w-full py-3 rounded-xl text-white font-bold text-lg
         bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-600 hover:to-purple-700
         shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition duration-300">Save User</button>
      </form>
    </div>
   </div>

    
  )
}

export default CreateUser