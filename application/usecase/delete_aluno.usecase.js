import { HttpStatusCode } from "axios";
import { update } from "../../infra/repositories/index.js";
import { errors, AppError } from "../../utils/index.js";

/**
 * Deleta o valor filtrado
 * @param {Record<string, string>} filter Filtro de Aluno
 * @param {Record<string, string>} input Dado de atualização do Aluno
 * @returns {Promise} Retorno do dado criado
 */
const delete_aluno_usecase = async (filter) => {
  const delete_logic = await update(filter, { deletedAt: new Date()});
  if (!delete_logic) {
    throw new AppError(
      errors.ALUNO_DELETE_ERROR,
      HttpStatusCode.Conflict
    );
  }
  return !!delete_logic;
};

export { delete_aluno_usecase };
