import { useState } from "react"

function UserForm({ addUser }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    age: "",
    email: ""
  })

  const [err, setErr] = useState({})

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    let e = {}

    if (!form.firstName) e.firstName = "Required"
    if (!form.lastName) e.lastName = "Required"
    if (!form.email.includes("@")) e.email = "Invalid email"
    if (form.age <= 0) e.age = "Invalid age"

    return e
  }

  const submit = (e) => {
    e.preventDefault()

    const e2 = validate()
    setErr(e2)

    if (Object.keys(e2).length !== 0) return

    const newUser = {
      id: Date.now(),
      ...form
    }

    addUser(newUser)

    setForm({
      firstName: "",
      lastName: "",
      age: "",
      email: ""
    })

    setErr({})
  }

  return (
    <form className="form" onSubmit={submit}>
      <input name="firstName" value={form.firstName} onChange={change} placeholder="First Name" />
      {err.firstName && <p className="error">{err.firstName}</p>}

      <input name="lastName" value={form.lastName} onChange={change} placeholder="Last Name" />
      {err.lastName && <p className="error">{err.lastName}</p>}

      <input name="age" value={form.age} onChange={change} placeholder="Age" />
      {err.age && <p className="error">{err.age}</p>}

      <input name="email" value={form.email} onChange={change} placeholder="Email" />
      {err.email && <p className="error">{err.email}</p>}

      <button>Add User</button>
    </form>
  )
}

export default UserForm