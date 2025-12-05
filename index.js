import { app } from "./infra/http/index.js";

export const PORT_APP = process.env.PORT_APP;

const run = () => {
  console.log("PORT_APP =>", process.env.PORT_APP);
  console.log("MONGO_URI =>", process.env.MONGO_URI);

  app.listen(PORT_APP, () => {
    console.log(`running in port: {${PORT_APP}}`);
  });
};

run();
