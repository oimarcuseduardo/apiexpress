import { Router } from "express";
import { HttpStatusCode } from "axios";

import { health } from "../../application/usecase/health.usecase.js";
import { create_aluno_usecase } from "../../application/usecase/create_aluno.usecase.js";
import { errors, AppError } from "../../utils/index.js";
import { update_aluno_usecase } from "../../application/usecase/update_aluno.usecase.js";
import { update_partial_aluno_usecase } from "../../application/usecase/patch_aluno.usecase.js";
import { delete_aluno_usecase } from "../../application/usecase/delete_aluno.usecase.js";
import { get_alunos_usecase } from "../../application/usecase/get_alunos.usecase.js";
import { get_one_aluno_usecase } from "../../application/usecase/get_one_aluno.usecase.js";

const routes = Router();

routes.get("/health", (_req, _res, _next) => {
  const response_data = {
    status: HttpStatusCode.Ok,
    data: health(),
  };
  return _res.status(HttpStatusCode.Ok).json(response_data);
});

routes.post("/aluno/create", async (_req, _res) => {
  try {
    const body = _req.body;
    const response = await create_aluno_usecase(body);
    const response_data = {
      status: HttpStatusCode.Created,
      data: response,
    };
    return _res.status(HttpStatusCode.Created).json(response_data);
  } catch (error) {
    if (error instanceof AppError) {
      return _res.status(error.status).json({
        status: error.status,
        error: {
          code: error.status,
          message: error.message,
        },
      });
    }

    return _res.status(500).json({
      status: HttpStatusCode.InternalServerError,
      error: { message: errors["INTERNAL_SERVER_ERROR"] },
      details: error.message ?? error,
    });
  }
});

routes.put("/aluno/update/:_id", async (_req, _res) => {
  try {
    const { body, params } = _req;
    const response = await update_aluno_usecase({ _id: params["_id"] }, body);
    const response_data = {
      status: HttpStatusCode.Accepted,
      data: response,
    };
    return _res.status(HttpStatusCode.Accepted).json(response_data);
  } catch (error) {
    if (error instanceof AppError) {
      return _res.status(error.status).json({
        status: error.status,
        error: {
          code: error.status,
          message: error.message,
        },
      });
    }

    return _res.status(500).json({
      status: HttpStatusCode.InternalServerError,
      error: { message: errors["INTERNAL_SERVER_ERROR"] },
      details: error.message ?? JSON.stringify(error),
    });
  }
});

routes.patch("/aluno/data/:_id", async (_req, _res) => {
  try {
    const { body, params } = _req;
    const response = await update_partial_aluno_usecase(
      { _id: params["_id"] },
      body
    );
    const response_data = {
      status: HttpStatusCode.Accepted,
      data: response,
    };
    return _res.status(HttpStatusCode.Accepted).json(response_data);
  } catch (error) {
    if (error instanceof AppError) {
      return _res.status(error.status).json({
        status: error.status,
        error: {
          code: error.status,
          message: error.message,
        },
      });
    }

    return _res.status(500).json({
      status: HttpStatusCode.InternalServerError,
      error: { message: errors["INTERNAL_SERVER_ERROR"] },
      details: error.message ?? JSON.stringify(error),
    });
  }
});

routes.delete("/aluno/delete/:_id", async (_req, _res) => {
  try {
    const { params } = _req;
    const response = await delete_aluno_usecase({ _id: params["_id"] });
    const response_data = {
      status: HttpStatusCode.Ok,
      data: response,
    };
    return _res.status(HttpStatusCode.Ok).json(response_data);
  } catch (error) {
    if (error instanceof AppError) {
      return _res.status(error.status).json({
        status: error.status,
        error: {
          code: error.status,
          message: error.message,
        },
      });
    }

    return _res.status(500).json({
      status: HttpStatusCode.InternalServerError,
      error: { message: errors["INTERNAL_SERVER_ERROR"] },
      details: error.message ?? JSON.stringify(error),
    });
  }
});

routes.get("/alunos", async (_req, _res) => {
  try {
    const response = await get_alunos_usecase({});
    const response_data = {
      status: HttpStatusCode.Ok,
      data: response,
    };
    return _res.status(HttpStatusCode.Ok).json(response_data);
  } catch (error) {
    if (error instanceof AppError) {
      return _res.status(error.status).json({
        status: error.status,
        error: {
          code: error.status,
          message: error.message,
        },
      });
    }

    return _res.status(500).json({
      status: HttpStatusCode.InternalServerError,
      error: { message: errors["INTERNAL_SERVER_ERROR"] },
      details: error.message ?? JSON.stringify(error),
    });
  }
});

routes.get("/aluno/:_id", async (_req, _res) => {
  try {
    const { params } = _req;
    const response = await get_one_aluno_usecase({
      _id: params["_id"],
    });
    const response_data = {
      status: HttpStatusCode.Ok,
      data: response,
    };
    return _res.status(HttpStatusCode.Ok).json(response_data);
  } catch (error) {
    if (error instanceof AppError) {
      return _res.status(error.status).json({
        status: error.status,
        error: {
          code: error.status,
          message: error.message,
        },
      });
    }

    return _res.status(500).json({
      status: HttpStatusCode.InternalServerError,
      error: { message: errors["INTERNAL_SERVER_ERROR"] },
      details: error.message ?? JSON.stringify(error),
    });
  }
});

export { routes };
