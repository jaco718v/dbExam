import { Router } from "express";
import { authorize, authenticate } from "../services/authService";

const router = Router();

router.post("/api/login", authorize, (req, res, next) => {
  const user = req.session.user;
  if (!user) {
    return res.status(401).send({ data: null });
  }
  res.send({
    data: { name: user.name, role: user.role}
  });
});

router.get("/api/logout", authenticate, (req, res) => {
  req.session.user = undefined;
  res.send({ data: null });
});

export default router;
