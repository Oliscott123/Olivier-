

function UserProfile({ user }) {
  return (
    <div className="card">
      <h1>{user.name}</h1>
      <p>Email: {user.email}</p>
      <p>Location: {user.location}</p>
    </div>
  );
}

export default UserProfile