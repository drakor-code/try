const Link = require('../models/Link');

exports.createSite = async (req, res) => {
  const { originalUrl, content } = req.body;
  const userId = req.user._id;

  try {
    const link = new Link({ originalUrl, content, userId });
    await link.save();
    res.status(201).send({ shortLink: `/${link.shortId}` });
  } catch (error) {
    res.status(400).send({ error: 'Error creating link' });
  }
};

exports.getSite = async (req, res) => {
  const { shortId } = req.params;

  try {
    const link = await Link.findOne({ shortId });
    if (!link) {
      return res.status(404).send({ error: 'Link not found' });
    }

    link.visits++;
    await link.save();

    if (link.originalUrl) {
      res.redirect(link.originalUrl);
    } else {
      res.send(link.content);
    }
  } catch (error) {
    res.status(400).send({ error: 'Error accessing link' });
  }
};

exports.editSite = async (req, res) => {
  const { id } = req.params;
  const { originalUrl, content } = req.body;
  const userId = req.user._id;

  try {
    const link = await Link.findOneAndUpdate(
      { _id: id, userId },
      { originalUrl, content },
      { new: true }
    );

    if (!link) {
      return res.status(404).send({ error: 'Link not found or you do not have permission to edit it' });
    }

    res.send({ message: 'Link updated successfully' });
  } catch (error) {
    res.status(400).send({ error: 'Error updating link' });
  }
};

exports.deleteSite = async (req, res) => {
  const { id } = req.params;
  const userId = req.user._id;

  try {
    const link = await Link.findOneAndDelete({ _id: id, userId });

    if (!link) {
      return res.status(404).send({ error: 'Link not found or you do not have permission to delete it' });
    }

    res.send({ message: 'Link deleted successfully' });
  } catch (error) {
    res.status(400).send({ error: 'Error deleting link' });
  }
};
