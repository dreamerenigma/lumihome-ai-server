import app from './app.js';
import { env } from './config/env.js';

let server;

const startServer = () => {
  server = app.listen(env.port, '0.0.0.0', () => {
    console.log('====================================');
    console.log('LumiHome AI Server started');
    console.log(`Environment: ${env.nodeEnv}`);
    console.log(`Port: ${env.port}`);
    console.log(`Health: http://localhost:${env.port}/health`);
    console.log('====================================');
  });

  server.on('error', (error) => {
    console.error('HTTP server error:', error.message);
    process.exit(1);
  });
};

const shutdownServer = (signal) => {
  console.log(`\n${signal} received. Shutting down server...`);

  if (!server) {
    process.exit(0);
    return;
  }

  server.close((error) => {
    if (error) {
      console.error('Error during server shutdown:', error);
      process.exit(1);
    }

    console.log('HTTP server closed successfully.');
    process.exit(0);
  });

  setTimeout(() => {
    console.error('Graceful shutdown timeout. Forcing exit.');
    process.exit(1);
  }, 10000).unref();
};

process.on('SIGTERM', () => shutdownServer('SIGTERM'));
process.on('SIGINT', () => shutdownServer('SIGINT'));

startServer();
