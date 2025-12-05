import { Schema, model } from "mongoose";

const AlunoSchema = new Schema(
  {
    nome: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    telefone: {
      type: String,
      required: true,
    },
    endereco: {
      type: String,
      required: true,
    },
    dataNascimento: {
      type: String,
      required: true,
    },
    matricula: {
      type: String,
      required: true,
      unique: true,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const AlunoModel = model("Aluno", AlunoSchema);

export { AlunoModel };
