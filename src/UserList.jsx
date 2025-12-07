import React from 'react'
import UserCard from "./UserCard";
const UesrList = ({ users }) => {
  return (
    <div>
      {users.map(user => (
        <UserCard
          key={user.id}
          name={user.name}
          email={user.email}
        />
      ))}
    </div>
  )
}

export default UesrList