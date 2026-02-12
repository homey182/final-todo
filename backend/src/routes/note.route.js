const expres = require("express");
const app = require("../app");
const noteModel = require("../model/note.model");

const router = expres.Router();

router.post("/notes", async (req, res) => {
  const title = req.body.title;
  await noteModel.create({ title: title });
  res.status(201).json({ message: "note created succesfully" });
});

router.get("/notes", async (req, res) => {
  const notes = await noteModel.find();
  res.status(200).json({ message: "note fetch successfully", notes });
});

router.delete("/notes/:id", async (req, res) => {
  const { id } = req.params;

  await noteModel.findOneAndDelete({ _id: id });
  res.status(201).json({ message: "note deleted successfully" });
});
module.exports = router;
