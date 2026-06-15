import React from "react";
import "../styles/userCard.css"
const UserCard = ({ user }) => {
  return (
    <div className="user-card">
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <p>{user.phone}</p>
      <p>{user.company.name}</p>
    </div>
  );
};

export default React.memo(UserCard);