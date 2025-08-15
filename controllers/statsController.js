const Link = require('../models/Link');

exports.getStats = async (req, res) => {
  const { id } = req.params;
  const userId = req.user._id;

  try {
    const link = await Link.findOne({ _id: id, userId });

    if (!link) {
      return res.status(404).send({ error: 'Link not found or you do not have permission to view its stats' });
    }

    res.send({ visits: link.visits });
  } catch (error) {
    res.status(400).send({ error: 'Error getting stats' });
  }
};
