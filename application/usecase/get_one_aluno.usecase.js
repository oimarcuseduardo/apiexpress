import { HttpStatusCode } from "axios";
import { find } from "../../infra/repositories/index.js";
import { errors, AppError } from "../../utils/index.js";

/**
 * Obtem valor filtrado
 * @param {Record<string, string>} filter Filtro de Aluno
 * @returns {Promise<Array<Record<string, unknown>>>} Retorno dados de todos os alunos
 */
const get_one_aluno_usecase = async (filter) => {
  const get_data = await find(filter);
  if (!get_data) {
    throw new AppError(
      errors.ALUNO_GET_ERROR,
      HttpStatusCode.Conflict
    );
  }
  return get_data;
};

export { get_one_aluno_usecase };
