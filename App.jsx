import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/users";

export default function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: ""
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await axios.get(API);
    setUsers(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`${API}/${editId}`, form);

      setUsers(
        users.map((u) =>
          u.id === editId ? { ...form, id: editId } : u
        )
      );

      setEditId(null);
    } else {
      const res = await axios.post(API, form);

      setUsers([
        ...users,
        { ...form, id: users.length + 1 }
      ]);
    }

    setForm({
      firstName: "",
      lastName: "",
      email: "",
      department: ""
    });
  };

  const deleteUser = async (id) => {
    await axios.delete(`${API}/${id}`);

    setUsers(users.filter((u) => u.id !== id));
  };

  const editUser = (user) => {
    setEditId(user.id);
    setForm(user);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>User Dashboard</h2>

      <form onSubmit={handleSubmit}>

        <input
          placeholder="First Name"
          value={form.firstName}
          onChange={(e) =>
            setForm({
              ...form,
              firstName: e.target.value
            })
          }
        />

        <input
          placeholder="Last Name"
          value={form.lastName}
          onChange={(e) =>
            setForm({
              ...form,
              lastName: e.target.value
            })
          }
        />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value
            })
          }
        />

        <input
          placeholder="Department"
          value={form.department}
          onChange={(e) =>
            setForm({
              ...form,
              department: e.target.value
            })
          }
        />

        <button>
          {editId ? "Update" : "Add User"}
        </button>

      </form>

      <table border="1" cellPadding="10">

        <thead>

          <tr>
            <th>ID</th>
            <th>First</th>
            <th>Last</th>
            <th>Email</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

          {users.map((u) => (

            <tr key={u.id}>

              <td>{u.id}</td>

              <td>{u.firstName}</td>

              <td>{u.lastName}</td>

              <td>{u.email}</td>

              <td>{u.department}</td>

              <td>

                <button
                  onClick={() =>
                    editUser(u)
                  }
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteUser(u.id)
                  }
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}