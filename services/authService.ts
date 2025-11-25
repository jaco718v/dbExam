import bcrypt from "bcrypt";
import { Request, Response, NextFunction } from "express";
import getMysqlDataSourceByRole from "../databases/mysqlConn.js";
import { GameUser } from "../entities/GameUser.js";

const userRepository = getMysqlDataSourceByRole("auth").getRepository(GameUser);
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
    .createQueryBuilder("game_user")
    .select(["game_user.hashed_password", "game_user.role"])
    .where("game_user.username = :username", { username: req.body.username })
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