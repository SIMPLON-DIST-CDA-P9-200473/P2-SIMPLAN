import { createUserSchema } from './users.schemas.js';
import { createUser } from './users.service.js';
import { setAuthCookie } from '../../lib/jwt.js';

export async function createUserHandler(req, res) {
  const data = createUserSchema.parse(req.body);
  const user = await createUser(data);

  setAuthCookie(res, user.id);
  res.status(201).json(user);
}
