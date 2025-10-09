import { useAuth } from '../../globalComponents/Authotication/AuthContext';

export interface UserRegistrationData {
  email: string;
  password: string;
  firstname: string;
  surname: string;
  phone_Number: string;
  country: string;
  postcode: string;
  town: string;
  streetaddress: string;
}

export interface updateUserData {
  firstname?: string;
  surname?: string;
  phone_Number?: string;
  country?: string;
  postcode?: string;
  town?: string;
  streetaddress?: string;
  email?: string;
}

const API_URL = 'http://13.60.242.161:3000/';
const register = 'users/register';
const update_user = 'users/me';

export function useRegisterUser() {
  const { setLocalItem, getLocalItem } = useAuth();

  const registerUser = async (data: UserRegistrationData) => {
    const registeration = {
      email: data.email,
      password: data.password,
    };
    const user_info = {
      firstname: data.firstname,
      surname: data.surname,
      street: data.streetaddress,
      town: data.town,
      post_code: data.postcode,
      phone_number: data.phone_Number,
      country: data.country,
    };

    try {
      const response = await fetch(`${API_URL}${register}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registeration),
      });
      const result = await response.json();

      if (!response.ok) {
        return { status: response.status, result };
      }

      const token = result.responseObject.token;
      setLocalItem('token', token);

      const updateUser = await fetch(`${API_URL}${update_user}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getLocalItem('token')}`,
        },
        body: JSON.stringify(user_info),
      });

      if (!updateUser.ok) {
        throw new Error('Network error');
      }

      return await updateUser.json();
    } catch (error: any) {
      console.error('Error registering user:', error);
      return { success: false, message: error.message };
    }
  };

  function getUser() {
    const token = getLocalItem('token');
    const data = fetch(`${API_URL}${update_user}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => response.json())
      .then((data) => {
        console.log('User data:', data);
        return data;
      })
      .catch((error) => {
        console.error('Error fetching user data:', error);
      });

    return data;
  }

  async function updateUser(data: updateUserData) {
    try {
      const user_info = {
        firstname: data.firstname,
        surname: data.surname,
        street: data.streetaddress,
        town: data.town,
        post_code: data.postcode,
        phone_number: data.phone_Number,
        country: data.country,
        email: data.email,
      };

      const response = await fetch(`${API_URL}${update_user}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getLocalItem('token')}`,
        },
        body: JSON.stringify(user_info),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log('User updated successfully:', result);
      return result;
    } catch (error: any) {
      console.error('Error updating user data:', error);
      return { success: false, message: error.message };
    }
  }

  async function deleteUser() {
    try {
      const response = await fetch(`${API_URL}${update_user}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getLocalItem('token')}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log('User deleted successfully:', result);

      setLocalItem('token', '');

      return result;
    } catch (error: any) {
      console.error('Error deleting user account:', error);
      return { success: false, message: error.message };
    }
  }

  return { registerUser, getUser, updateUser, deleteUser };
}
