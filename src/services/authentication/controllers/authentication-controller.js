import userRepositories from "../../users/repositories/user-repositories.js";

import authenticationRepositories from "../repositories/authentication-repositories.js";

import TokenManager from "../../../security/token-manager.js";

import response from "../../../utils/response.js";

export const login = async (req, res) => {
  const { email, password } = res.locals.validated.body;

  const id = await userRepositories.verifyUserCredential(email, password);

  const accessToken = TokenManager.generateAccessToken(id);

  const refreshToken = TokenManager.generateRefreshToken(id);

  await authenticationRepositories.addToken(refreshToken, id);

  return response(res, 200, "Authentication successful", {
    accessToken,
    refreshToken,
  });
};

export const refreshAuthentication = async (req, res) => {
  const { refreshToken } = res.locals.validated.body;

  const { id } = TokenManager.verifyRefreshToken(refreshToken);

  await authenticationRepositories.verifyToken(refreshToken, id);

  const accessToken = TokenManager.generateAccessToken(id);

  return response(res, 200, "Access token refreshed successfully", {
    accessToken,
  });
};

export const logout = async (req, res) => {
  const { refreshToken } = res.locals.validated.body;

  const { id } = TokenManager.verifyRefreshToken(refreshToken);

  await authenticationRepositories.deleteToken(refreshToken, id);

  return response(res, 200, "Logout successful");
};
