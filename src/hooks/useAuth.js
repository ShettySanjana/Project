import { useDispatch, useSelector } from 'react-redux';
import {
  loginUser,
  registerUser,
  resetUserPassword,
  logout,
  updateProfiles,
} from '../redux/slices/authSlice';

export function useAuth() {
  const dispatch = useDispatch();
  const { user, token, loading, error } = useSelector((state) => state.auth);

  const isAuthenticated = !!(user && token);

  const login = (email, password) => dispatch(loginUser(email, password));
  const register = (email, password, name) =>
    dispatch(registerUser(email, password, name));
  const resetPassword = (email) => dispatch(resetUserPassword(email));
  const signOut = () => dispatch(logout());
  const setProfiles = (profiles) => dispatch(updateProfiles(profiles));

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    login,
    register,
    resetPassword,
    logout: signOut,
    updateProfiles: setProfiles,
  };
}
