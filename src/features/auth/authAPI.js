import defaultUsers from '../../mock/auth/users.json';
import { storage } from '../../utils/localStorage';

// Initialize users database in localStorage if not exists
const USERS_KEY = 'registered_users';
if (!storage.get(USERS_KEY)) {
  storage.set(USERS_KEY, defaultUsers);
}

export const authAPI = {
  login: async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = storage.get(USERS_KEY) || defaultUsers;
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
          // Exclude password from returned user data
          const { password: _, ...userData } = user;
          resolve({
            user: userData,
            token: `mock-jwt-token-for-user-${user.id}`
          });
        } else {
          reject({ message: 'Invalid email or password' });
        }
      }, 800); // Simulated latency
    });
  },

  signup: async (name, email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = storage.get(USERS_KEY) || defaultUsers;
        const exists = users.some(u => u.email === email);

        if (exists) {
          reject({ message: 'User with this email already exists' });
        } else {
          const newUser = {
            id: users.length + 1,
            name,
            email,
            password
          };
          
          storage.set(USERS_KEY, [...users, newUser]);
          const { password: _, ...userData } = newUser;
          
          resolve({
            user: userData,
            token: `mock-jwt-token-for-user-${newUser.id}`
          });
        }
      }, 800); // Simulated latency
    });
  }
};
