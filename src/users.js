function Users() {
  const users = [
    { id: 1, name: "Qudrat", age: 18 },
    { id: 2, name: "Aziza", age: 20 },
  ];

  return (
    <div>
      {users.map((user) => (
        <p key={user.id}>
          {user.name} — {user.age} yosh
        </p>
      ))}
    </div>
  );
}
export default Users;
