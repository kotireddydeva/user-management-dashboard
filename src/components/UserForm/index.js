import { useState, useEffect } from "react"

const UserForm = ({ selectedUser, onSubmit, onCancel }) => {

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        department: ""
    })

    useEffect(() => {
        if (selectedUser) {
            setFormData({
                firstName: selectedUser.firstName || selectedUser.name.split(" ")[0] || "",
                lastName: selectedUser.lastName || selectedUser.name.split(" ")[1] || "",
                email: selectedUser.email || "",
                department: selectedUser.department || "",
            })
        }
        else {
            setFormData({
                firstName: "",
                lastName: "",
                email: "",
                department: ""
            }
            )
        }
    }, [selectedUser])

    const handleChange = (event) =>
        setFormData({ ...formData, [event.target.name]: event.target.value })

    const handleSubmit = (event) => {
        event.preventDefault()
        if (!formData.email.includes("@")) {
            alert("Enter a valid email!")
            return
        }
        onSubmit(formData)
    }
    return (
        <form className="form-container" onSubmit={handleSubmit}>
            <label className="form-label" htmlFor="firstName">First Name</label>
            <input
                className="form-input"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                type="text"
                onChange={handleChange}
                required
            />

            <label className="form-label" htmlFor="lastName">Last Name</label>
            <input
                className="form-input"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                type="text"
                onChange={handleChange}
                required
            />

            <label className="form-label" htmlFor="email">Email</label>
            <input
                className="form-input"
                id="email"
                name="email"
                value={formData.email}
                type="email"
                onChange={handleChange}
                required
            />

            <label className="form-label" htmlFor="department">Department</label>
            <input
                className="form-input"
                id="department"
                name="department"
                placeholder="Department"
                value={formData.department}
                onChange={handleChange}
                required
            />

            <div className="form-buttons">
                <button className="submit-button" type="submit">
                    {selectedUser ? "Update" : "Add"} User
                </button>
                <button className="cancel-button" type="button" onClick={onCancel}>
                    Cancel
                </button>
            </div>
        </form>

    )
}

export default UserForm