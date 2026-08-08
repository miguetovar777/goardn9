export function LoginValidation(form) {
  if (!form) return false;
  const phoneInput = form.querySelector('#phoneNumber');
  if (!phoneInput) return false;
  const value = (phoneInput.value || '').replace(/\D/g, '');
  // Valid if at least 7 digits (adjust as needed)
  return value.length >= 7;
}

export default LoginValidation;
