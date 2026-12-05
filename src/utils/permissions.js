/**
 * ¿Puede editar o borrar el recurso? Solo un admin.
 *
 * @param {Object|string} user - El id del usuario, como ObjectId o como string
 * @returns {boolean} true si es admin
 */
export function isAdmin(user) {
  return user.admin;
}

/**
 * ¿Es este usuario el autor del recurso?
 *
 * @param {AuthUser} user - El usuario del token (req.user)
 * @param {Object|string} authorId - El id del autor, como ObjectId o como string
 * @returns {boolean} true si son el mismo usuario
 * @example
 * isOwner(req.user, bug.author)          // un bug
 * isOwner(req.user, solution.author.id)  // una solución
 */
export function isOwner(user, authorId) {
  return user._id === authorId.toString();
}

/**
 * ¿Puede editar o borrar el recurso? Solo su autor o un admin.
 *
 * @param {AuthUser} user - El usuario del token (req.user)
 * @param {Object|string} authorId - El id del autor, como ObjectId o como string
 * @returns {boolean} true si es el autor o si es admin
 */
export function isOwnerOrAdmin(user, authorId) {
  return isAdmin(user) || isOwner(user, authorId);
}