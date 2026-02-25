"use server";

import { auth } from "@/lib/auth";

export async function signInWithEmail(data: {
  email: string;
  password: string;
}) {
  try {
    const result = await auth.api.signInEmail({
      body: {
        email: data.email,
        password: data.password,
      },
    });

    return { success: true };
  } catch (error) {
    return { success: false };
  }
}

export async function signUpWithEmail(data: {
  name: string;
  email: string;
  password: string;
}) {
  try {
    const result = await auth.api.signUpEmail({
      body: {
        name: data.name,
        email: data.email,
        password: data.password,
      },
    });

    return { success: true };
  } catch (error) {
    return { success: false };
  }
}