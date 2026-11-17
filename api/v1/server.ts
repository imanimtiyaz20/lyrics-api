import express, { Request, Response, NextFunction } from 'express';
import useragent from 'useragent';

import { SHUTDOWN_NOTICE } from './notice';
import log from "./utils/logger";

const app = express();
const PORT = process.env.PORT || 3000;

function logDetails(req: Request, res: Response, next: NextFunction) {
  const currentTime = new Date().toISOString();
  const agent = useragent.parse(req.headers['user-agent']);
  const browserDetails = `${agent.toAgent()} on ${agent.os}`;
  const ipAddress = req.ip;

  log.success(`[${currentTime}] Request: ${req.method} ${req.originalUrl}`);
  log.warn(`[${currentTime}] User-Agent: ${browserDetails} | IP: ${ipAddress}`);
  next();
}

app.use(logDetails);

app.use((req, res) => {
  res.status(200).type('text/plain').send(SHUTDOWN_NOTICE);
});

export const startServer = () => {
  app.listen(PORT, () => {
    log.info(`Lyrics API Server is now running on port: ${PORT}`);
  });
};
