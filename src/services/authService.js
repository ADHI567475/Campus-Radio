import api from "../api/axios";
import ENDPOINTS from "../api/endpoints";

const STORAGE_KEY = "campus-radio-user";
const TOKEN_KEY = "token";

// ----------------------------
// Get Current Logged User
// ----------------------------
export async function getCurrentUser() {
  const user = localStorage.getItem(STORAGE_KEY);

  return user ? JSON.parse(user) : null;
}

// ----------------------------
// Register
// ----------------------------
export async function register(formData) {
  try {
    const payload = {
      name: formData.nickname,
      email: formData.email,
      password: formData.password,
    };

    const response = await api.post(
      ENDPOINTS.AUTH.REGISTER,
      payload
    );

    if (!response.data.success) {
      throw new Error(
        response.data.message || "Registration failed."
      );
    }

    const { token, user } = response.data.data;

    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    }

    if (user) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(user)
      );
    }

    return user;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
      error.message ||
      "Registration failed."
    );
  }
}

// ----------------------------
// Login
// ----------------------------
export async function login(email, password) {
  try {
    const response = await api.post(
      ENDPOINTS.AUTH.LOGIN,
      {
        email,
        password,
      }
    );

    if (!response.data.success) {
      throw new Error(
        response.data.message || "Login failed."
      );
    }

    const { token, user } = response.data.data;

    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    }

    if (user) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(user)
      );
    }

    return user;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
      error.message ||
      "Login failed."
    );
  }
}

// ----------------------------
// Logout
// ----------------------------
export async function logout() {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(TOKEN_KEY);
}

// ----------------------------
// Forgot Password
// ----------------------------
export async function forgotPassword(email) {
  console.log("Waiting for backend:", email);

  return true;
}

// ----------------------------
// Verify OTP
// ----------------------------
export async function verifyOTP(code) {
  console.log("Waiting for backend:", code);

  return true;
}

// ----------------------------
// Resend OTP
// ----------------------------
export async function resendOTP(email) {
  console.log("Waiting for backend:", email);

  return true;
}