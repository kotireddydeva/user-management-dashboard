import { useState, useEffect } from "react"
import UserForm from "../UserForm"
import UserList from "../UserList"
import SearchFilter from "../SearchFilter"
import Pagination from "../Pagination"
import { getUsers, addUser, updateUser, deleteUser } from '../../api/usersApi'

const Dashboard = () => {
    const [allUsers, setAllUsers] = useState([])
    const [showForm, setShowForm] = useState(false)
    const [selectedUser, setSelectedUser] = useState(null)
    const [users, setUsers] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const [usersPerPage, setUsersPerPage] = useState(5)
    const [searchText, setSearchText] = useState("")
    const [filterBy, setFilterBy] = useState("firstName")

    useEffect(() => {
        loadUsers()
    }, [])

    useEffect(() => {
        applyFilters()
    }, [searchText, allUsers, currentPage, usersPerPage, filterBy])

    const loadUsers = async () => {
        try {
            const response = await getUsers()
            setAllUsers(response.data)
        }
        catch (error) {
            console.log(`Error: ${error.message}`)
        }
    }

    const handleAddUser = async (newUser) => {
        try {
            const response = await addUser(newUser)
            setAllUsers([...allUsers, { ...newUser, id: response.data.id }])
            setShowForm(false)
        }
        catch (error) {
            console.log(`Error: ${error.message}`)
        }

    }

    const handleEditUser = async (updatedUser) => {
        console.log(selectedUser.id)
        try {
            await updateUser(selectedUser.id, updatedUser)
            setAllUsers(
                allUsers.map((user) => (user.id === selectedUser.id ? { ...user, ...updatedUser } : user))
            )
            setSelectedUser(null)
            setShowForm(false)
        }
        catch (error) {
            console.log(`Error: ${error.message}`)
        }
    }

    const handleDeleteUser = async (id) => {
        try {
            await deleteUser(id)
            setAllUsers(allUsers.filter((u) => u.id !== id))
        }
        catch (error) {
            console.log(`Error: ${error.message}`)
        }
    }

    const handleSubmitForm = (data) => {
        if (selectedUser) {
            handleEditUser(data)
        }
        else {
            handleAddUser(data)
        }

    }
    const applyFilters = () => {
        let filtered = [...allUsers]

        if (searchText) {
            filtered = filtered.filter((user) => {
                let fieldValue = ""

                if (filterBy === "firstName") {
                    fieldValue = user.firstName || user.name?.split(" ")[0] || ""
                } else if (filterBy === "lastName") {
                    fieldValue = user.lastName || user.name?.split(" ")[1] || ""
                } else {
                    fieldValue = user[filterBy] || ""
                }

                return fieldValue.toString().toLowerCase().includes(searchText.toLowerCase())
            })
        }


        const indexOfLast = currentPage * usersPerPage
        const indexOfFirst = indexOfLast - usersPerPage
        setUsers(filtered.slice(indexOfFirst, indexOfLast))
    }


    return (
        <div className="dashboard-header">
            <h1 className="dashboard-title">User Management Dashboard</h1>
            {!showForm && <button
                type="button"
                className="add-user-button"
                onClick={() => { setShowForm(true); setSelectedUser(null); }}
            >
                Add User
            </button>}
            {showForm && (
                <UserForm
                    selectedUser={selectedUser}
                    onSubmit={handleSubmitForm}
                    onCancel={() => setShowForm(false)}
                />
            )}

            <SearchFilter onSearch={(text, filter) => {
                setSearchText(text)
                setFilterBy(filter)
            }} />

            <UserList
                users={users}
                onEdit={(user) => { setSelectedUser(user); setShowForm(true) }}
                onDelete={handleDeleteUser}
                onSort={(key) => {
                    setUsers([...users].sort((a, b) => (a[key] > b[key] ? 1 : -1)))
                }}
            />

            <Pagination
                totalUsers={allUsers.length}
                usersPerPage={usersPerPage}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                setUsersPerPage={setUsersPerPage}
            />
        </div>
    )
}

export default Dashboard