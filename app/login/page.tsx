import { Metadata } from "next";
import { LoginClient } from "./_components/login-client";

export const metadata: Metadata = {
  title: "Login",
};

export default function Login() {
  return <LoginClient />;
}
