import { HttpStatusCode } from "axios";
import { create } from "../../infra/repositories/index.js";
import { errors, AppError, isValidEmail } from "../../utils/index.js";
import { Aluno } from "../domain/aluno.type.js";

/**
 * Método de validação
 * @param {Aluno} aluno input do dado do aluno
 * @returns
 */
const validate = (aluno) => {
  if (!aluno) {
    throw new AppError(
      "Não foi enviado informações de aluno.",
      HttpStatusCode.BadRequest,
      "AL-IV"
    );
  }
  if (!aluno.nome) {
    throw new AppError(
      "Não foi enviado o nome do aluno.",
      HttpStatusCode.BadRequest,
      "AL-IV"
    );
  }
  if (!aluno.email) {
    throw new AppError(
      "Não foi enviado o e-mail do aluno.",
      HttpStatusCode.BadRequest,
      "AL-IV"
    );
  }
  if (!aluno.dataNascimento) {
    throw new AppError(
      "Não foi enviado a data de nascimento do aluno.",
      HttpStatusCode.BadRequest,
      "AL-IV"
    );
  }
  if (!aluno.matricula) {
    throw new AppError(
      "Não foi enviado a matrícula do aluno.",
      HttpStatusCode.BadRequest,
      "AL-IV"
    );
  }
  if (!isValidEmail(aluno.email)) {
    throw new AppError(
      "Não foi enviado um e-mail válido de aluno.",
      HttpStatusCode.BadRequest,
      "AL-IV"
    );
  }
  if (!aluno.telefone) {
    throw new AppError(
      "Não foi enviado o telefone do aluno.",
      HttpStatusCode.BadRequest,
      "AL-IV"
    );
  }
  return true;
};
/**
 * Cria e retorna o aluno criado
 * @param {Record<string, string>} input Dado de entrada do Aluno
 * @returns {Promise} Retorno do dado criado
 */
const create_aluno_usecase = async (input) => {
  const aluno = Aluno(input);

  const validate_data = validate(aluno);
  if (!validate_data) {
    throw validate_data;
  }
  const create_aluno_on_repository = await create(input);
  if (!create_aluno_on_repository) {
    throw new AppError(
      errors.ALUNO_CREATE_ERROR,
      HttpStatusCode.InternalServerError
    );
  }
  return create_aluno_on_repository;
};

export { create_aluno_usecase };
