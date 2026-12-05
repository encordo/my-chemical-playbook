import { ExperimentModel } from "../models/experiment.model.js";


/**
 * Lista los experimentos.
 *
 * @returns {Promise<Object[]>} La lista de experimentos (vacía si no hay ninguno)
 */
const getExperiments = async () => {
  //Para la muestra de todos los experimentos, sólo se devuelven título,descripción y los id de experimento y autor.
  return ExperimentModel.find({},{title: 1, description:1, author_id:1});
};

/**
 * Lista los experimentos.
 *
 * @param {string} id - El _id del autor
 * @returns {Promise<Object[]>} La lista de experimentos (vacía si no hay ninguno)
 */
const getExperimentsByAuthor = async (id) => {
  //Para la muestra de todos los experimentos, sólo se devuelven título,descripción y los id de experimento y autor.
  return ExperimentModel.find({author_id: id}, 'title description');
};


/**
 * Busca un experimento
 
 *
 * @param {string} id - El _id del experimento
 * @returns {Promise<Object|null>} El experimento, o null si no existe
 */
const getExperimentById = async (id) => {
  return ExperimentModel.findById(id);
};

/**
 * Crea un experimento.
 *
 * @param {Object} data - Los datos del experimento, con el autor ya puesto
 * @returns {Promise<Object>} El bug creado, con el nombre del autor
 */
const createExperiment = async (data) => {
  const experiment = await ExperimentModel.create(data);
  return experiment.populate();
};

/**
 * Guarda los cambios de un experimento. save() ejecuta las validaciones del esquema.
 *
 * @param {Object} experiment - El experimento (documento de Mongoose) modificado en memoria
 * @returns {Promise<Object>} El experimento guardado.
 */
const saveExperiment = async (experiment) => {
  await experiment.save();
  return experiment.populate();
};

/**
 * Borra un experiment (y con él sus productos químicos e instrumentos, que van dentro).
 *
 * @param {Object} experiment - El experimento (documento de Mongoose) a borrar
 * @returns {Promise<void>}
 */
const deleteExperiment = async (experiment) => {
  await experiment.deleteOne();
};

export { getExperiments, getExperimentsByAuthor, getExperimentById, createExperiment, saveExperiment, deleteExperiment };