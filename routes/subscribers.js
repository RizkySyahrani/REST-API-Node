const express = require("express");
const router = express.Router();
const Subscriber = require("../models/subscribers");

// Getting all
router.get("/", async (req, res) => {
  try {
    const subscribers = await Subscriber.find();
    res.json(subscribers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Getting one
router.get("/:id", getSubscriber, (req, res) => {
  res.json({ message: `Subscriber with ID ${req.params.id}` });
});
// Creating one
router.post("/", async (req, res) => {
  try {
    const subscriber = new Subscriber(req.body);
    const newSubscriber = await subscriber.save();
    res.status(201).json(newSubscriber);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Updating one
router.patch("/:id", getSubscriber, async (req, res) => {
  if (req.body.name != null) {
    res.subscriber.name = req.body.name;
  }
  if (req.body.subscribedToChannel != null) {
    res.subscriber.subscribedToChannel = req.body.subscribedToChannel;
  }
  try {
    const updatedSubscriber = await Subscriber.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedSubscriber);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
// Deleting one
router.delete("/:id", getSubscriber, async (req, res) => {
  try {
    const deletedSubscriber = await Subscriber.findByIdAndDelete(req.params.id);
    res.json({ message: `Subscriber with ID ${req.params.id} deleted` });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

async function getSubscriber(req, res, next) {
  let subscriber;
  try {
    subscriber = await Subscriber.findById(req.params.id);
    if (subscriber == null) {
      return res.status(404).json({ message: error.message });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }

  res.subscriber = subscriber;
  next();
}

module.exports = router;
