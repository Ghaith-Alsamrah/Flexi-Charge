import { useAuth } from '../../globalComponents/Authotication/AuthContext';

export interface UserLoginData {
  email: string;
  password: string;
}

const API_URL = 'http://13.60.242.161:3000/';
const login = 'users/login';

export function useLoginUser() {
  const { setIsLoggedIn, setLocalItem } = useAuth();

  const loginUser = async (data: UserLoginData) => {
    try {
      const response = await fetch(`${API_URL}${login}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        return { status: response.status, result };
      }
      const token = result.responseObject.token;
      setLocalItem('token', token);
      setLocalItem('isLoggedIn', 'true');
      setIsLoggedIn(true);
      return { status: response.status, result };
    } catch (error: any) {
      console.error('Error logging in:', error);
      return { success: false, message: error.message };
    }
  };

  return { loginUser };
}
