import { getBestMove } from './chessEngine';

self.onmessage = async ({ data }) => {
  try {
    const result = await getBestMove(data.fen, data.botId);
    self.postMessage({ result });
  } catch (error) {
    self.postMessage({ error: error instanceof Error ? error.message : 'Analisis gagal.' });
  }
};
