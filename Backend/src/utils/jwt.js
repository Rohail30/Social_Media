import JWT from "jsonwebtoken";

export const generateToken = async (id) => {
  const payload = {
    sub: id,
    role: "role",
    iss: "Social_Media",
    iat: Math.floor(Date.now() / 1000),
  };

  return JWT.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

export const verifyToken = async (token) => {
  try {
    const decoded = JWT.verify(token, process.env.JWT_SECRET);
    return decoded.sub;  // <-- now function returns payload
  } catch (err) {
    console.error("Invalid token:", err);
    return null;
  }
};
