import { connectDB as connect } from "../db/mongo.js";

import { errors, AppError } from "../../utils/index.js";
import { AlunoModel } from "../models/aluno.model.js";
import { HttpStatusCode } from "axios";

/**
 * Criar
 * @param {Record<string, unknown>} data input data create
 * @returns {Promise<Record<string, unknown>>} retorna o objeto criado
 */
const create = async (data) => {
  try {
    await connect();

    const created = await AlunoModel.create(data);

    if (!created) {
      throw new Error(errors.ALUNO_CREATE_ERROR);
    }

    const find_after_created = await AlunoModel.findOne({
      email: data.email,
    });

    return {
      nome: find_after_created.nome,
      email: find_after_created.email,
      telefone: find_after_created.telefone,
      endereco: find_after_created.endereco,
      matricula: find_after_created.matricula,
      dataNascimento: find_after_created.dataNascimento,
    };
  } catch (error) {
    if (error.code === 11000) {
      throw new AppError(
        "O aluno que está tentando criar já existe.",
        HttpStatusCode.Conflict
      );
    }
  }
};

/**
 * Atualizar
 * @param {Record<string, unknown>} filter filtra objeto
 * @param {Record<string, unknown>} data input data create
 * @returns {Promise<Record<string, unknown>>} retorna o objeto criado
 */
const update = async (filter, data) => {
  await connect();

  const updated = await AlunoModel.findOneAndUpdate(filter, data, {
    new: true,
  });

  if (!updated) {
    throw new Error(errors.ALUNO_UPDATE_ERROR);
  }
  const find_after_updated = await AlunoModel.findOne(filter);

  return {
    nome: find_after_updated.nome,
    email: find_after_updated.email,
    telefone: find_after_updated.telefone,
    endereco: find_after_updated.endereco,
    matricula: find_after_updated.matricula,
    dataNascimento: find_after_updated.dataNascimento,
  };
};

/**
 * Buscar item
 * @param {Record<string, unknown>} filter filtra objeto
 * @returns {Promise<Record<string, unknown>>} retorna o objeto
 */
const find = async (filter = {}) => {
  await connect();

  const aluno = await AlunoModel.findOne({ ...filter, deletedAt: null });

  return {
    nome: aluno.nome,
    email: aluno.email,
    telefone: aluno.telefone,
    endereco: aluno.endereco,
    matricula: aluno.matricula,
    dataNascimento: aluno.dataNascimento,
  };
};

/**
 * Buscar items
 * @param {Record<string, unknown>} filter filtra objeto
 * @returns {Promise<Record<string, unknown>>} retorna os objetos
 */
const get = async (filter) => {
  await connect();

  const aluno = await AlunoModel.find({ ...filter, deletedAt: null });

  if (!aluno) {
    throw new Error(errors.ALUNO_NOT_FOUND);
  }

  return aluno;
};

/**
 * Deleta item
 * @param {Record<string, unknown>} filter filtra objeto
 * @returns {Promise<boolean>} retorna boolean
 */
const del = async (filter) => {
  await connect();

  const deleted = await AlunoModel.findOneAndDelete(filter);

  if (!deleted) {
    throw new Error(errors.ALUNO_DELETE_ERROR);
  }

  return !!deleted;
};

export { create, update, find, get, del };
