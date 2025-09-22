import * as authRepo from "../auth/authRepository.js";
import { generateToken, verifyToken } from "../../utils/jwt.js";

export const register = async (firstName, lastName, email, password) => {
  const userExists = await authRepo.findByEmail(email);
  if (userExists) {
    console.log("{ registeration: Unsuccessful, error: User already exists }");
    return;
  }

  const user = await authRepo.createUser(firstName, lastName, email, password);

  if (!user) {
    console.log("{ registeration: Unsuccessful, error: User creation failed }");
    return;
  }

  const token = await generateToken(user._id);

  return { user, token };
};

export const verifyEmail = async (token) => {
  const id = await verifyToken(token);
  const userExists = await authRepo.findById(id);
  if (!userExists) {
    console.log("{ registeration: Unsuccessful, error: User does not exist }");
    return;
  }
  await authRepo.verifyUser(id);
  return true;
};

export const login = async (email, password) => {
    
  const user = await authRepo.findByEmail(email);
  
  if (!user) {
    console.log("{ login: Unsuccessful, error: User does not exist }");
    return;
  }

  const passwordMatched = await authRepo.isPasswordMatch(user, password)

  if (passwordMatched){
    const token = await generateToken(user._id);
    console.log("[User]",user)
    return {user, token};
  }
  return null;
};
