import { createContext, useEffect, useState } from "react";
import { app } from "../../firebase/Firebase.Config";
import {
  createUserWithEmailAndPassword,
  FacebookAuthProvider,
  GoogleAuthProvider,
  onAuthStateChanged,
  RecaptchaVerifier,
  sendEmailVerification,
  sendPasswordResetEmail,
  getAuth,
  signInWithEmailAndPassword,
  signInWithPhoneNumber,
  signInWithPopup,
  signOut,
  updateProfile,
  setPersistence,
  browserLocalPersistence,
} from "firebase/auth";

import useAxiosPublic from "../../hooks/useAxiosPublic/useAxiosPublic";

export const AuthContext = createContext(null);

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const facebookProvider = new FacebookAuthProvider();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const axiosPublic = useAxiosPublic();

  useEffect(() => {
    setPersistence(auth, browserLocalPersistence)
      .then(() => {
        // console.log(" Firebase persistence set to localStorage");
      })
      .catch((err) => console.error("Persistence error:", err));
  }, []);

  // Signup with Email and Password
  const emailSignUp = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // Update User's Display Name
  const updateName = (displayName) => {
    setLoading(true);
    return updateProfile(auth.currentUser, { displayName });
  };

  // Email verification
  const emailVerification = (loggedUser) => {
    setLoading(true);
    return sendEmailVerification(loggedUser);
  };

  // Signin with Email and Password
  const emailSignIn = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const googleSignUp = async () => {
    setLoading(true);
    await setPersistence(auth, browserLocalPersistence);
    return signInWithPopup(auth, googleProvider);
  };

  const facebookSignUp = async () => {
    setLoading(true);
    await setPersistence(auth, browserLocalPersistence);
    return signInWithPopup(auth, facebookProvider)     
  };

  // Logout
  const logout = () => {
    setLoading(true);
    return signOut(auth);
  };

  // Password Reset Email
  const passwordResetEmail = (email) => {
    setLoading(true);
    return sendPasswordResetEmail(auth, email);
  };

  // Phone Number Authentication
  const onPhoneSignUp = async (phoneNumber) => {
    setLoading(true);
    const recaptcha = new RecaptchaVerifier(auth, "recaptcha-container", {});
    return signInWithPhoneNumber(auth, phoneNumber, recaptcha);
  };

  // Track User Authentication State
 useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
    setUser(currentUser);
    setLoading(true);

    if (currentUser?.email) {
      try {
        // Post user email to backend to get JWT
        await axiosPublic.post("/jwt", { email: currentUser.email });
      } catch (error) {
        console.error("JWT storage failed:", error);
      }
    }

    setLoading(false);
  });

  return () => unsubscribe();
}, []);


  // console.log("User context state:", user);

  const authInfo = {
    user,
    loading,
    emailSignUp,
    updateName,
    emailVerification,
    emailSignIn,
    googleSignUp,
    passwordResetEmail,
    facebookSignUp,
    onPhoneSignUp,
    logout,
  };

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
