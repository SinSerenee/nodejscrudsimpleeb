module.exports = (db) => {
  return {
    getAll: async () => {
      const [rows] = await db.query("SELECT * FROM users");
      return rows;
    },

    create: async (user) => {
      const { name, email, age } = user;
      const [result] = await db.query(
        "INSERT INTO users (name, email, age) VALUES (?, ?, ?)",
        [name, email, age]
      );
      return { id: result.insertId, ...user };
    },

    update: async (id, user) => {
      const { name, email, age } = user;
      await db.query(
        "UPDATE users SET name=?, email=?, age=? WHERE id=?",
        [name, email, age, id]
      );
      return { id, ...user };
    },

    remove: async (id) => {
      await db.query("DELETE FROM users WHERE id=?", [id]);
      return { message: "User deleted", id };
    },
  };
};
