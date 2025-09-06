module.exports = (userModel) => {
  return {
    getUsers: async (req, res) => {
      try {
        const users = await userModel.getAll();
        res.json(users);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    },

    addUser: async (req, res) => {
      try {
        const user = await userModel.create(req.body);
        res.status(201).json(user);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    },

    updateUser: async (req, res) => {
      try {
        const user = await userModel.update(req.params.id, req.body);
        res.json(user);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    },

    deleteUser: async (req, res) => {
      try {
        const result = await userModel.remove(req.params.id);
        res.json(result);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    },
  };
};
