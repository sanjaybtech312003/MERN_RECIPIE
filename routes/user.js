import express from "express";

const router = express.Router();

router.post("/register", (req, res) => {
  const { name, gmail, password } = req.body;
});

export default router;
