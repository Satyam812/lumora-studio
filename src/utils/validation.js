export const validateEmail = (email) => {
  if (!email || email.trim() === '') return 'Email is required';
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!re.test(email)) return 'Please enter a valid email address';
  return null;
};

export const validatePhone = (phone) => {
  if (!phone || phone.trim() === '') return null; // Optional field
  // Just a basic check for at least 7 digits, allowing spaces, plus, dashes, parens
  const re = /^[\d\s\-+\(\)]{7,20}$/;
  if (!re.test(phone)) return 'Please enter a valid phone number';
  return null;
};

export const validateRequired = (value, fieldName = 'This field') => {
  if (!value || value.trim() === '') return `${fieldName} is required`;
  return null;
};

export const validateLength = (value, max, fieldName = 'This field') => {
  if (value && value.length > max) return `${fieldName} must be less than ${max} characters`;
  return null;
};
