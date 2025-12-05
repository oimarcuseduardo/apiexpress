import { HttpStatusCode } from "axios";

/**
 * Método de health check
 * @returns {Record<string, unknown>}
 */
const health =  () => {
    console.log('ok');
    return {
        status: HttpStatusCode.Ok,
        datetime: new Date(),
    }    
};

export { health };