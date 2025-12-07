const express = require("express");
const router = express.Router();
const taskCtrl = require("../controllers/task.controller");
const auth = require("../middlewares/auth.middleware");

router.use(auth);

router.post("/", taskCtrl.createTask);
router.get("/", taskCtrl.getTasks);
router.put("/:id", taskCtrl.updateTask);
router.delete("/:id", taskCtrl.deleteTask);
router.patch("/:id/done", taskCtrl.markDone);

module.exports = router;
