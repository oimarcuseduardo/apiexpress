const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validar e-mail
 * @param {string} email 
 * @returns {boolean} retorno de validação
 */
const isValidEmail = (email) => {
  return emailRegex.test(email);
}

export { isValidEmail }