import React from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';

const ORG_DOMAIN = "lptindia.in"; // Replace with your organization domain

const Login = ({ onLogin }) => {
const handleSuccess = (credentialResponse) => {
  const user = jwtDecode(credentialResponse.credential);
  if (user.hd === ORG_DOMAIN) {
    onLogin({ email: user.email.toLowerCase(), ...user });
  } else {
    alert('Please login with your organization email only.');
  }
};



  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}>
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => alert('Login Failed')}
        useOneTap
      />
    </div>
  );
};

export default Login;

