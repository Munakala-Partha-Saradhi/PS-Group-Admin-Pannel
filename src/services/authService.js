import {
  signIn,
  confirmSignIn,
  resetPassword,
  confirmResetPassword,
} from "aws-amplify/auth";
import { postAPI } from "../api/methods";
import { api } from "../api/client";

export const resolveUsername = async (data, options = {}) => {
  return await postAPI({
    client: api.resolveUsername,
    endPoint: "/auth/find-active-username",
    data,
    ...options,
  });
};

export const signInOtp = async ({ username, email, mobile }) => {
  if (!mobile && !email) {
    throw new Error("Enter email or mobile number");
  }

  if (!username) {
    throw new Error("Username is required");
  }

  const isEmail = Boolean(email?.trim());

  const signInResult = await signIn({
    username,
    options: {
      authFlowType: "CUSTOM_WITHOUT_SRP",
      clientMetadata: {
        login_type: isEmail ? "email" : "phone",
      },
    },
  });

  if (
    signInResult.nextStep?.signInStep ===
    "CONFIRM_SIGN_IN_WITH_CUSTOM_CHALLENGE"
  ) {
    const handshakeResult = await confirmSignIn({
      challengeResponse: "INIT_LOGIN",
      options: {
        clientMetadata: {
          login_type: isEmail ? "email" : "phone",
        },
      },
    });

    return { ...handshakeResult, username };
  }

  throw new Error(
    signInResult?.nextStep?.signInStep ||
      "Unexpected auth flow. Unable to initiate OTP.",
  );
};

export const confirmOtp = async ({ code }) => {
  return await confirmSignIn({ challengeResponse: code });
};

export const signInPassword = async ({ identifier, username, password }) => {
  if (!identifier || !password)
    throw new Error("Email or phone number and password required");
  console.log(identifier, password, username);
  return await signIn({
    username,
    password,
    options: {
      authFlowType: "USER_SRP_AUTH",
      clientMetadata: {
        identifier: identifier,
      },
    },
  });
};

export const sendResetPasswordOtp = async (username) => {
  return await resetPassword({ username });
};

export const confirmNewPassword = async ({ username, code, newPassword }) => {
  return await confirmResetPassword({
    username,
    confirmationCode: code,
    newPassword,
  });
};
