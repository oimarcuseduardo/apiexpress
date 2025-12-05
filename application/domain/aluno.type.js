import { errors } from "../../utils/errors.constants.js";

const Aluno = ({ nome, email, telefone, endereco, dataNascimento, matricula }) => {
  if (
    !nome ||
    !email ||
    !telefone ||
    !endereco ||
    !dataNascimento ||
    !matricula
  ) {
    throw new Error(errors.ALUNO_INVALID_DATA);
  }
  return {
    nome,
    email,
    matricula,
    dataNascimento,
    endereco,
    telefone,
  };
};

export { Aluno };
