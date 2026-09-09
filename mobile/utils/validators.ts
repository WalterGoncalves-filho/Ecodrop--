export const isValidEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const isValidCPF = (cpf: string): boolean => {
  const unmasked = cpf.replace(/\D/g, '');
  return unmasked.length === 11;
};

export const isValidPassword = (pass: string): boolean => {
  return pass.length >= 8;
};

export const doPasswordsMatch = (pass: string, confirm: string): boolean => {
  return pass === confirm;
};
