import jwt from "jsonwebtoken";

export const auth = (req, next) => {
  const token = decodeURIComponent(req.header("Authorization")).split(" ")[0];

  try {
    if (!token) console.log("Authentication token not missing");
    const user = jwt.verify(token, "secret", { complete: true });
    req.user = user;
    next();
  } catch (error) {
    console.log("token session exprired");
  }
};
