import { Router } from "express";
import { readBearerToken, requireAuth } from "./requireAuth";
import { createSession, endSession } from "./authService";

const router = Router();

router.post("/login", (request, response) => {
  const body = (request.body ?? {}) as { email?: unknown; password?: unknown };
  const session = createSession(body.email, body.password);
  if (!session) {
    response.status(401).json({ message: "Email hoặc mật khẩu chưa đúng." });
    return;
  }
  response.json(session);
});



//router check đnagư nhập 
router.post("/logout", requireAuth, (request, response) => {
  const token = readBearerToken(request);
  if (token) endSession(token);
  response.status(204).send();
});

export default router;
