import { HttpStatusCode } from "axios";
import { update } from "../../infra/repositories/index.js";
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
 * Atualiza e retorna o aluno
 * @param {Record<string, string>} filter Filtro de Aluno
 * @param {Record<string, string>} input Dado de atualização do Aluno
 * @returns {Promise} Retorno do dado criado
 */
const update_aluno_usecase = async (filter, input) => {
  const aluno = Aluno(input);

  const validate_data = validate(aluno);
  if (!validate_data) {
    throw validate_data;
  }
  const update_aluno_on_repository = await update(filter, input);
  if (!update_aluno_on_repository) {
    throw new AppError(
      errors.ALUNO_UPDATE_ERROR,
      HttpStatusCode.InternalServerError
    );
  }
  return update_aluno_on_repository;
};

export { update_aluno_usecase };
