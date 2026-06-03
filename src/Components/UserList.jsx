import { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <h2 className="text-center text-xl font-semibold mt-10">
        Loading users...
      </h2>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {listOfUser.map((user) => (
        <div
          key={user.id}
          className="bg-white rounded-xl shadow-lg p-5 hover:shadow-xl transition"
        >
          <h2 className="text-xl font-bold text-blue-600">
            {user.name}
          </h2>

          <p className="text-gray-600 mt-2">
            <strong>Username:</strong> {user.username}
          </p>

          <p className="text-gray-600">
            <strong>Email:</strong> {user.email}
          </p>

          <p className="text-gray-600">
            <strong>Phone:</strong> {user.phone}
          </p>

          <p className="text-gray-600">
            <strong>Website:</strong> {user.website}
          </p>
        </div>
      ))}
    </div>
  );
}

export default UserList;