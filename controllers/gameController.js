const Game = require('../models/Game');

/**
 * @desc    Criar um novo game
 * @route   POST /api/games
 * @access  Public
 */
exports.createGame = async (req, res, next) => {
  try {
    const { titulo, genero, plataforma, lancamento } = req.body;

    // Validação básica
    if (!titulo || !genero || !plataforma || !lancamento) {
      return res.status(400).json({
        success: false,
        error: 'Por favor, forneça todos os campos obrigatórios'
      });
    }

    const game = await Game.create({
      titulo,
      genero,
      plataforma,
      lancamento
    });

    res.status(201).json({
      success: true,
      message: 'Game criado com sucesso',
      data: game
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Listar todos os games
 * @route   GET /api/games
 * @access  Public
 */
exports.getAllGames = async (req, res, next) => {
  try {
    const games = await Game.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: games.length,
      data: games
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Buscar um game pelo ID
 * @route   GET /api/games/:id
 * @access  Public
 */
exports.getGameById = async (req, res, next) => {
  try {
    const game = await Game.findById(req.params.id);

    if (!game) {
      return res.status(404).json({
        success: false,
        error: 'Game não encontrado'
      });
    }

    res.status(200).json({
      success: true,
      data: game
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Atualizar um game existente
 * @route   PUT /api/games/:id
 * @access  Public
 */
exports.updateGame = async (req, res, next) => {
  try {
    const { titulo, genero, plataforma, lancamento } = req.body;

    // Verifica se o game existe
    let game = await Game.findById(req.params.id);

    if (!game) {
      return res.status(404).json({
        success: false,
        error: 'Game não encontrado'
      });
    }

    // Atualiza o game
    game = await Game.findByIdAndUpdate(
      req.params.id,
      { titulo, genero, plataforma, lancamento },
      {
        new: true, // Retorna o documento atualizado
        runValidators: true // Executa as validações do schema
      }
    );

    res.status(200).json({
      success: true,
      message: 'Game atualizado com sucesso',
      data: game
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Deletar um game pelo ID
 * @route   DELETE /api/games/:id
 * @access  Public
 */
exports.deleteGame = async (req, res, next) => {
  try {
    const game = await Game.findById(req.params.id);

    if (!game) {
      return res.status(404).json({
        success: false,
        error: 'Game não encontrado'
      });
    }

    await Game.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Game deletado com sucesso',
      data: {}
    });
  } catch (error) {
    next(error);
  }
};
