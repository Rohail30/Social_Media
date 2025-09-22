import * as authService from "../auth/authService.js";

export const register = async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    const { user, token } = await authService.register(
      firstName,
      lastName,
      email,
      password
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 60 * 60 * 1000,
    });

    return res.status(201).json({
      message: "Signup successful",
      user: { id: user._id, email: user.email },
    });
  } catch (error) {
    console.log("[ Body ]", error);
    return res.status(500).json({ error: error });
  }
};

export const verifyEmail = async (req, res) => {
  try {
    const { token } = req.body;
    const isVerified = authService.verifyEmail(token);
    if (isVerified) {
      return res.status(201).json({
        message: "verification successful",
      });
    }
  } catch (error) {
    return res.status(500).json({ error: error });
  }
};

export const login = async (req, res) => {
  try {
    
    const { email, password } = req.body;
    const { user, token } = await authService.login(email, password);

    console.log("[User]",user)

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 60 * 60 * 1000,
    });

    return res.status(201).json({
      message: "Signin successful",
      user: { id: user._id, email: user.email, token: token },
    });
  } catch (error) {}
};
