import { useEffect, useRef, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Context from "../context/Context";
import * as authService from "../services/authService";
import { fetchUserAttributes, getCurrentUser } from "aws-amplify/auth";
import { decryptData, encryptData } from "../utils/secureStorage";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

export const useAuth = () => {
  const { setAuthError, setUser, loginLoading, setLoginLoading } =
    useContext(Context);
  const fetchUserNameMutation = useFetchUserName();
  const nav = useNavigate();

  const loginPassword = async ({ identifier, password }) => {
    setAuthError("");
    setLoginLoading(true);
    try {
      const username = await fetchUserNameMutation.mutateAsync(identifier);
      if (username) {
        await authService.signInPassword({ username, identifier, password });
        const signInData = await getCurrentUser();
        const userData = await fetchUserAttributes();
        setUser({
          ...signInData,
          ...userData,
          name: userData.name || userData.email || signInData.username,
        });
        nav("/projects", { replace: true });
      }
    } catch (err) {
      setAuthError(err.message || "Login failed");
      throw err;
    } finally {
      setLoginLoading(false);
    }
  };

  const resetPasswordOtp = async ({ email }) => {
    setAuthError("");
    setLoginLoading(true);
    try {
      const username = await fetchUserNameMutation.mutateAsync(email);
      if (username) {
        await authService.sendResetPasswordOtp(username);
        sessionStorage.setItem(
          "forgetPasswordUser",
          encryptData(JSON.stringify({ email })),
        );
      }
    } catch (err) {
      // console.log(err);
      setAuthError(
        err.message === "username is required to resetPassword"
          ? ""
          : err.message || "Failed to send reset code",
      );
      throw err;
    } finally {
      setLoginLoading(false);
    }
  };

  const setNewPassword = async ({ code, newPassword }) => {
    setAuthError("");
    setLoginLoading(true);
    try {
      const decryptedData = decryptData(
        sessionStorage.getItem("forgetPasswordUser"),
      );
      const username = await fetchUserNameMutation.mutateAsync(
        decryptedData.email,
      );
      if (username) {
        await authService.confirmNewPassword({ username, code, newPassword });
        sessionStorage.removeItem("forgetPasswordUser");
      }
    } catch (err) {
      // console.log(err);
      setAuthError(err.message || "Failed to send reset code");
      throw err;
    } finally {
      setLoginLoading(false);
    }
  };

  return {
    loginPassword,
    resetPasswordOtp,
    setNewPassword,
    loginLoading,
  };
};

export const useFetchUserName = () => {
  const { setAuthError } = useContext(Context);
  return useMutation({
    mutationFn: async (identifier) => {
      const payload = identifier.includes("@")
        ? { email: identifier.trim() }
        : { phone: identifier.trim() };

      const res = await authService.resolveUsername(payload, {
        onError: (error) => {
          toast.error(error?.message || "Failed to resolve username");
        },
      });
      if (res.statusCode !== 200) {
        setAuthError(res.body);
        throw new Error(res.body || "Failed to resolve username");
      }

      return res.body.username;
    },
  });
};
