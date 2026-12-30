import React, { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminTopbar from "./AdminTopbar";

function CategoriesPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [categories, setCategories] = useState([]);
  const [newName, setNewName] = useState("");
  const [newCount, setNewCount] = useState(0);

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editCount, setEditCount] = useState(0);
  const [message, setMessage] = useState("");

  const filteredCategories = categories.filter((cat) => {
    const q = searchQuery.toLowerCase();
    return (
      cat.id.toLowerCase().includes(q) || cat.name.toLowerCase().includes(q)
    );
  });

  const handleAddCategory = (e) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) {
      setMessage("Please enter a category name.");
      return;
    }

    const duplicate = categories.some(
      (cat) => cat.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (duplicate) {
      setMessage("That category already exists.");
      return;
    }

    const nextNum = String(categories.length + 1).padStart(2, "0");
    const newCategory = {
      id: `CAT-${nextNum}`,
      name: trimmed,
      paintingsCount: Math.max(0, Number(newCount) || 0),
    };

    setCategories([...categories, newCategory]);
    setNewName("");
    setNewCount(0);
    setMessage(`Added "${trimmed}".`);
  };

  const startEdit = (cat) => {
    setEditingId(cat.id);
    setEditName(cat.name);
    setEditCount(cat.paintingsCount);
    setMessage("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName("");
    setEditCount(0);
  };

  const handleUpdateCategory = (id) => {
    const trimmed = editName.trim();
    if (!trimmed) {
      setMessage("Category name cannot be empty.");
      return;
    }

    setCategories(
      categories.map((cat) =>
        cat.id === id
          ? {
              ...cat,
              name: trimmed,
              paintingsCount: Math.max(0, Number(editCount) || 0),
            }
          : cat
      )
    );
    setEditingId(null);
    setMessage(`Updated category ${id}.`);
  };

  const handleDeleteCategory = (id, name) => {
    setCategories(categories.filter((cat) => cat.id !== id));
    if (editingId === id) cancelEdit();
    setMessage(`Deleted "${name}".`);
  };

  return (
    <div className="admin-layout">
      <AdminSidebar
        activeTab="Categories"
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <div className="admin-main">
        <AdminTopbar
          pageTitle="Categories"
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <main className="admin-content">
          <div className="admin-panel">
            <h2>Manage Categories</h2>
            <p className="admin-description">
              Add, update, or remove art categories for the marketplace.
            </p>

            {/* Add Category */}
            <form className="add-category-card" onSubmit={handleAddCategory}>
              <h3>Add Category</h3>
              <div className="add-category-fields">
                <div className="field-group">
                  <label htmlFor="categoryName">Category Name</label>
                  <input
                    id="categoryName"
                    type="text"
                    placeholder="e.g., Abstract, Portrait, Madhubani"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                  />
                </div>

                <div className="field-group count-group">
                  <label htmlFor="paintingsCount">Paintings Available</label>
                  <input
                    id="paintingsCount"
                    type="number"
                    min="0"
                    value={newCount}
                    onChange={(e) => setNewCount(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn-primary">
                  + Add Category
                </button>
              </div>
              {message && <p className="status-message">{message}</p>}
            </form>

            {/* Categories Table */}
            <div className="admin-table-wrap">
              <table className="admin-table categories-table">
                <thead>
                  <tr>
                    <th>Category ID</th>
                    <th>Name</th>
                    <th>Paintings Available</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCategories.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="empty-row">
                        No categories
                      </td>
                    </tr>
                  ) : (
                    filteredCategories.map((cat) => {
                      const isEditing = editingId === cat.id;
                      return (
                        <tr key={cat.id}>
                          <td className="cat-id">{cat.id}</td>
                          <td>
                            {isEditing ? (
                              <input
                                type="text"
                                className="inline-input"
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                              />
                            ) : (
                              cat.name
                            )}
                          </td>
                          <td>
                            {isEditing ? (
                              <input
                                type="number"
                                min="0"
                                className="inline-input inline-count"
                                value={editCount}
                                onChange={(e) => setEditCount(e.target.value)}
                              />
                            ) : (
                              <span className="count-badge">
                                {cat.paintingsCount}
                              </span>
                            )}
                          </td>
                          <td className="actions-cell">
                            {isEditing ? (
                              <>
                                <button
                                  type="button"
                                  className="btn btn-save"
                                  onClick={() => handleUpdateCategory(cat.id)}
                                >
                                  Save
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-cancel"
                                  onClick={cancelEdit}
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  className="btn btn-update"
                                  onClick={() => startEdit(cat)}
                                >
                                  Update
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-delete"
                                  onClick={() =>
                                    handleDeleteCategory(cat.id, cat.name)
                                  }
                                >
                                  Delete
                                </button>
                              </>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>

        <footer className="admin-footer">
          © 2026 Kalakriti. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

export default CategoriesPage;