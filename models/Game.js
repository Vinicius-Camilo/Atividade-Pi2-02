const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, 'O título do game é obrigatório'],
      trim: true,
      minlength: [2, 'O título deve ter pelo menos 2 caracteres'],
      maxlength: [100, 'O título não pode ter mais de 100 caracteres']
    },
    genero: {
      type: String,
      required: [true, 'O gênero do game é obrigatório'],
      trim: true,
      minlength: [2, 'O gênero deve ter pelo menos 2 caracteres']
    },
    plataforma: {
      type: String,
      required: [true, 'A plataforma do game é obrigatória'],
      trim: true,
      minlength: [2, 'A plataforma deve ter pelo menos 2 caracteres']
    },
    lancamento: {
      type: Number,
      required: [true, 'O ano de lançamento é obrigatório'],
      min: [1950, 'O ano de lançamento deve ser maior que 1950'],
      max: [new Date().getFullYear() + 5, 'O ano de lançamento não pode ser muito distante no futuro']
    }
  },
  {
    timestamps: true, // Adiciona createdAt e updatedAt automaticamente
    versionKey: false // Remove o campo __v
  }
);

// Middleware para capitalizar o título antes de salvar
gameSchema.pre('save', function(next) {
  if (this.titulo) {
    this.titulo = this.titulo.trim();
  }
  if (this.genero) {
    this.genero = this.genero.trim();
  }
  if (this.plataforma) {
    this.plataforma = this.plataforma.trim();
  }
  next();
});

const Game = mongoose.model('Game', gameSchema);

module.exports = Game;
