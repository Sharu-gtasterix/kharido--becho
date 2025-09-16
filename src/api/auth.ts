// src/api/auth.ts
import api from './client';

export type RegisterBody = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  mobileNumber: number | string;
  address: string;
  role: 'BUYER' | 'SELLER';   // <-- role required
};

export async function registerUser(body: RegisterBody) {
  // Send exactly what backend expects
  const res = await api.post('/api/v1/users/register', body);
  return res.data;
}
