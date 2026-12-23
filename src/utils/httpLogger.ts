import morgan from "morgan";
import logger from "./logger.js";

const httpLogger = morgan("combined", {
    stream: {
        write: (message: string) => {

            const status = Number(message.split(" ")[8]);

            if (status >= 500) {
                logger.error(message.trim());
            } else if (status >= 400) {
                logger.warn(message.trim());
            } else {
                logger.info(message.trim());
            }

        }
    }
});

export default httpLogger;
