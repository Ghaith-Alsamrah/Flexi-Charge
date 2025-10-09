import { useAuth } from '../../globalComponents/Authotication/AuthContext';

const API_URL = 'http://13.60.242.161:3000/';
const logout = 'users/logout';

export function useLogoutUser() {
  const { setIsLoggedIn, getLocalItem, setLocalItem } = useAuth();

  const logoutUser = async () => {
    try {
      const token = getLocalItem('token');

      const response = await fetch(`${API_URL}${logout}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token ? `Bearer ${token}` : '',
        },
      });

      if (!response.ok) {
        throw new Error(`Logout failed: ${response.status}`);
      }

      setLocalItem('token', '');
      setIsLoggedIn(false);

      return { success: true };
    } catch (error: any) {
      console.error('Error logging out:', error);
      return { success: false, message: error.message };
    }
  };

  return { logoutUser };
}
