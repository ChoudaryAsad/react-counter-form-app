function UserCard({ user }) {
  return (
    <div className="user-card">
      <h2>Registration Successful 🎉</h2>

      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Age:</strong> {user.age}</p>
      <p><strong>Gender:</strong> {user.gender}</p>
      <p><strong>Country:</strong> {user.country}</p>
      <p><strong>Skills:</strong> {user.skills}</p>
    </div>
  );
}

export default UserCard;