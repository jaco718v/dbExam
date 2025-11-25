import bcrypt from "bcrypt";
import { Request, Response, NextFunction } from "express";
import getMysqlDataSourceByRole from "../databases/mysqlConn.js";
import { User } from "../entities/User.js";

const userRepository = getMysqlDataSourceByRole("basic").getRepository(User);
const saltRounds = 14;

function authenticate(req: Request, res: Response, next: NextFunction) {
  if (req.session.user) {
    next();
  } else {
    res.send({ data: null });
  }
}

async function authorize(req: Request, res: Response, next: NextFunction) {
  const userData = await userRepository
    .createQueryBuilder("user")
    .select(["user.hashed_password", "user.role"])
    .where("user.username = :username", { username: req.body.username })
    .getOne();

  if (userData && (await bcrypt.compare(req.body.password, userData.hashed_password || "")))
  {
    req.session.user = { name: req.body.username, role: userData.role };
    next();
  } else {
    res.status(401).send("Incorrect email or password");
  }
}


export { authenticate, authorize};