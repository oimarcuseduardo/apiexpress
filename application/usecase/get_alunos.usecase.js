import { HttpStatusCode } from "axios";
import { get } from "../../infra/repositories/index.js";
import { errors, AppError } from "../../utils/index.js";

/**
 * Obtem valores filtrado
 * @param {Record<string, string>} filter Filtro de Aluno
 * @returns {Promise<Array<Record<string, unknown>>>} Retorno dados de todos os alunos
 */
const get_alunos_usecase = async (filter) => {
  const get_datas = await get(filter);
  if (!get_datas) {
    throw new AppError(
      errors.ALUNO_GET_ERROR,
      HttpStatusCode.Conflict
    );
  }
  return get_datas.map((data) => ({
    nome: data.nome,
    email: data.email,
    telefone: data.telefone,
    dataNascimento: data.dataNascimento,
    matricula: data.matricula,
    id: data._id,
    created_at: data.createdAt
  }));
};

export { get_alunos_usecase };
