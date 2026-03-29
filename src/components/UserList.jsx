function UserList({ users }) {
  return (
    <div className="list">
      {users.map(u => (
        <div className="card" key={u.id}>
          <p>{u.firstName} {u.lastName}</p>
          <p>Age: {u.age}</p>
          <p>{u.email}</p>
        </div>
      ))}
    </div>
  )
}

export default UserList