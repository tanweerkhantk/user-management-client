import axios from "axios"

const API = "https://user-management-server-chi.vercel.app/api/users"


//all user api
export const getUsers = () => axios.get(API)

//single user api
export const getUser = (id) => axios.get(`${API}/${id}`)

//create user api
export const createUser = (data) => axios.post(API, data)

//update user api
export const updateUser = (id, data) => axios.put(`${API}/${id}`, data)

//delete user api
export const deleteUser = (id) => axios.delete(`${API}/${id}`)