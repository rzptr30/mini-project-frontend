export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!email) {
    return 'Email is required';
  }
  
  if (!emailRegex.test(email)) {
    return 'Please enter a valid email address';
  }
  
  return '';
};

export const validatePassword = (password) => {
  if (!password) {
    return 'Password is required';
  }
  
  if (password.length < 6) {
    return 'Password must be at least 6 characters';
  }
  
  if (password.length > 128) {
    return 'Password is too long (max 128 characters)';
  }
  
  if (/\s/.test(password)) {
    return 'Password cannot contain spaces';
  }
  
  return '';
};

export const getPasswordStrength = (password) => {
  if (!password) return { strength: 0, label: '', color: '' };
  
  let strength = 0;
  
  if (password.length >= 6) strength += 1;
  if (password.length >= 8) strength += 1;
  if (password.length >= 12) strength += 1;
  
  if (/[a-z]/.test(password)) strength += 1; 
  if (/[A-Z]/.test(password)) strength += 1; 
  if (/[0-9]/.test(password)) strength += 1; 
  if (/[^a-zA-Z0-9]/.test(password)) strength += 1; 
  
  if (strength <= 2) {
    return { strength, label: 'Weak', color: '#dc2626' };
  } else if (strength <= 4) {
    return { strength, label: 'Fair', color: '#f59e0b' };
  } else if (strength <= 5) {
    return { strength, label: 'Good', color: '#10b981' };
  } else {
    return { strength, label: 'Strong', color: '#059669' };
  }
};

export const validateConfirmPassword = (password, confirmPassword) => {
  if (!confirmPassword) {
    return 'Please confirm your password';
  }
  
  if (password !== confirmPassword) {
    return 'Passwords do not match';
  }
  
  return '';
};

export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  
  return input
    .trim()
    .replace(/[<>]/g, ''); 
};