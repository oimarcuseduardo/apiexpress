import { HttpStatusCode } from "axios";
import { update } from "../../infra/repositories/index.js";
import { errors, AppError } from "../../utils/index.js";

/**
 * Atualiza e retorna um dado de um aluno
 * @param {Record<string, string>} filter Filtro de Aluno
 * @param {Record<string, string>} input Dado de atualização do Aluno
 * @returns {Promise} Retorno do dado criado
 */
const update_partial_aluno_usecase = async (filter, input) => {
  const update_aluno_on_repository = await update(filter, input);
  if (!update_aluno_on_repository) {
    throw new AppError(
      errors.ALUNO_UPDATE_ERROR,
      HttpStatusCode.InternalServerError
    );
  }
  return update_aluno_on_repository;
};

export { update_partial_aluno_usecase };
