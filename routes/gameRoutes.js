const express = require('express');
const router = express.Router();
const {
  createGame,
  getAllGames,
  getGameById,
  updateGame,
  deleteGame
} = require('../controllers/gameController');

/**
 * Rotas para /api/games
 */

// Criar um novo game e listar todos os games
router.route('/')
  .post(createGame)
  .get(getAllGames);

// Buscar, atualizar e deletar um game específico por ID
router.route('/:id')
  .get(getGameById)
  .put(updateGame)
  .delete(deleteGame);

module.exports = router;
