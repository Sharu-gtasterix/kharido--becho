// src/api/auth.ts
import api from './client';

export type LoginBody = {
  username: string; // backend expects `username`, not `email`
  password: string;
};

export type LoginResponse = {
  expiresIn: number;
  roles: string[];
  accessToken: string;
};

export async function loginUser(body: LoginBody): Promise<LoginResponse> {
  const res = await api.post<LoginResponse>('/jwt/login', body);
  return res.data;
}

export type RegisterBody = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  mobileNumber: number | string;
  address: string;
  role: 'BUYER' | 'SELLER'| 'USER';
};

export async function registerUser(body: RegisterBody) {
  const res = await api.post('/api/v1/users/register', body);
  return res.data;
}
