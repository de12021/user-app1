import { useEffect, useState } from "react"
import UserList from "./components/UserList"
import UserForm from "./components/UserForm"
import Search from "./components/Search"
import "./App.css"

function App() {
  const [users, setUsers] = useState([])
  const [text, setText] = useState("")

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then(r => r.json())
      .then(d => setUsers(d.users))
  }, [])

  const addUser = (u) => {
    setUsers(prev => [u, ...prev])
  }

  const filtered = users.filter(u =>
    (u.firstName + " " + u.lastName)
      .toLowerCase()
      .includes(text.toLowerCase())
  )

  return (
    <div className="app">
      <h1 className="app__title">Users</h1>

      <Search text={text} setText={setText} />
      <UserForm addUser={addUser} />
      <UserList users={filtered} />
    </div>
  )
}

export default App