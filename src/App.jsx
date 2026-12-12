// import React, { useState } from "react";
// import { users as data } from "./Component/Users";
// import Modal from "./Component/Modal";

// function App() {
//   let [users, setUsers] = useState(data);
//   let [showModal, setShovModal] = useState(false);

//   const handleDelete = (id) => {
//     setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
//   };

//   return (
//     <div>
//       <table>
//         <tbody>
//           {users.map((user) => (
//             <tr key={user.id}>
//               <td>{user.id}</td>
//               <td>{user.name}</td>
//               <td>{user.lastname}</td>
//               <td>{user.job}</td>
//               <td>{user.age}</td>
//               <td>{user.address}</td>
//               <td>{user.image}</td>
//               <td>{user.role}</td>

//               {!showModal && (
//                 <td>
//                   <button onClick={() => setShovModal(true)}>Edit</button>
//                 </td>
//               )}
//               <td>
//                 <button onClick={() => handleDelete(user.id)}>Dalte</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//       {showModal && <Modal setShowModal={setShovModal} />}
//     </div>
//   );
// }

// export default App;
import React, { useState } from "react";
import { users as data } from "./Component/Users";
import Modal from "./Component/Modal";
// import "./App.css";

function App() {
  const [users, setUsers] = useState(data);
  const [editingUser, setEditingUser] = useState(null);

  const handleDelete = (id) => {
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
  };

  const handleSave = (updatedUser) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === updatedUser.id ? updatedUser : user,
      ),
    );
    setEditingUser(null);
  };

  return (
    <div className="app-container">
      <div className="table-card">
        <div className="table-header">
          <h2>Foydalanuvchilar ro'yxati</h2>
          <span className="user-count">Jami: {users.length} ta</span>
        </div>

        <div className="table-wrapper">
          <table className="users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Rasm</th>
                <th>Ism Familiya</th>
                <th>Kasbi</th>
                <th>Yosh</th>
                <th>Manzil</th>
                <th>Rol</th>
                <th>Amallar</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>#{user.id}</td>
                  <td>
                    <img src={user.image} alt={user.name} className="avatar" />
                  </td>
                  <td className="full-name">
                    {user.name} {user.lastname}
                  </td>
                  <td>{user.job}</td>
                  <td>{user.age}</td>
                  <td className="address-cell">{user.address}</td>
                  <td>
                    <span className={`badge role-${user.role}`}>
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn btn-edit"
                        onClick={() => setEditingUser(user)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-delete"
                        onClick={() => handleDelete(user.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editingUser && (
        <Modal
          user={editingUser}
          onSave={handleSave}
          onClose={() => setEditingUser(null)}
        />
      )}
    </div>
  );
}

export default App;
