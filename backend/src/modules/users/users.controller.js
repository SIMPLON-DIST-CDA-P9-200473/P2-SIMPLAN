import { createUserSchema } from './users.schemas.js';
import { createUser } from './users.service.js';

export async function createUserHandler(req, res) {
  const data = createUserSchema.parse(req.body);
  await createUser(data);
  res.sendStatus(201);
}
