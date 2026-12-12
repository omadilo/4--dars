// import React from "react";

// function Modal({ setShowModal }) {
//   return (
//     <div>

//       <button onClick={() => setShowModal(false)}>Saqlash</button>
//       <button onClick={() => setShowModal(false)}>O'chirish</button>
//     </div>
//   );
// }

// export default Modal;
import React, { useState } from "react";

function Modal({ user, onSave, onClose }) {
  const [formData, setFormData] = useState({ ...user });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "age" ? Number(value) : value,
    }));
  };

  // Tasodifiy rasm generatsiya qilish
  const handleRandomImage = () => {
    const gender = Math.random() > 0.5 ? "men" : "women";
    const randomNum = Math.floor(Math.random() * 99) + 1;
    setFormData((prev) => ({
      ...prev,
      image: `https://randomuser.me/api/portraits/${gender}/${randomNum}.jpg`,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Ma'lumotlarni tahrirlash</h3>
          <button className="close-icon" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {/* Rasm va Random tugmasi */}
          <div className="modal-avatar-section">
            <img
              src={formData.image}
              alt={formData.name}
              className="modal-avatar"
            />
            <button
              type="button"
              className="btn btn-random"
              onClick={handleRandomImage}
            >
              🔄 Random rasm
            </button>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Ism</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Familiya</label>
              <input
                type="text"
                name="lastname"
                value={formData.lastname}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Kasbi</label>
              <input
                type="text"
                name="job"
                value={formData.job}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Yosh</label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label>Manzil</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label>Rol</label>
              <select name="role" value={formData.role} onChange={handleChange}>
                <option value="user">user</option>
                <option value="admin">admin</option>
                <option value="moderator">moderator</option>
              </select>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-cancel" onClick={onClose}>
              Bekor qilish
            </button>
            <button type="submit" className="btn btn-save">
              Saqlash
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Modal;
