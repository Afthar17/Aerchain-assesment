import jwt from "jsonwebtoken";
import User from "../models/authModel.js";
import { JWT_SECRET } from "../utils/dotenv.js";

export const protect = async (req, res, next) => {
  try {
    const token = req.cookies.jwt;
    if (!token) {
      res.status(401).json({ message: "Not authorized, no token" });
    }
    const decoded = jwt.verify(token, JWT_SECRET);
    if (!decoded) {
      res.status(401).json({ message: "Not authorized, invalid token" });
    }
    const user = await User.findById(decoded.userId).select("-password");
    if (!user) {
      res.status(401).json({ message: "Not authorized, user not found" });
    }
    req.user = user;
    next();
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error });
    console.log(error.message, error.stack);
  }
};
