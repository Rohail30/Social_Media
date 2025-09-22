import User from "../../schemas/User.js";
import bcrypt from "bcrypt";

export const findByEmail = async (email) => {
  const user = await User.findOne({ email: email });
  return user;
};

export const findById = async (id) => {
  const user = await User.findOne({ _id: id });
  return user;
};

export const createUser = async (firstName, lastName, email, password) => {
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(password, salt);
  return await User.create({
    firstName,
    lastName,
    email,
    password: passwordHash,
  });
};

export const verifyUser = async (id) => {
  const user = await User.findOne({ _id: id }).select("_id");
  if (!user) {
    console.log("{ registeration: Unsuccessful, error: User does not exist }");
    return;
  }
  user.emailVerified = true;
  await user.save();
};

export const isPasswordMatch = async (user, password) => {
  console.log("[Hello]", user.password);
  return await bcrypt.compare(password, user.password);
};
