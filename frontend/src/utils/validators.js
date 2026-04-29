export function validateRegister(data) {
  const errors = [];
  if (!data.firstName?.trim()) errors.push("First name is required.");
  if (!data.lastName?.trim()) errors.push("Last name is required.");
  if (!data.username?.trim()) errors.push("Username is required.");
  if (!data.email?.trim()) errors.push("Email is required.");
  if (!data.password) errors.push("Password is required.");
  if (data.password !== data.confirmPassword) errors.push("Passwords do not match.");
  if (!data.acceptTerms) errors.push("You must accept Terms and Conditions.");
  return errors;
}
