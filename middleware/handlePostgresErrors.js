const ERRORS = {
  INVALID_TYPE: "22P02",
  UNIQUE_VIOLATION: "23505",
  FOREIGN_KEY_VIOLATION: "23503",
  NOT_NULL_VIOLATION: "23502",
  CHECK_VIOLATION: "23514",
};

export default function handlePostgresErrors(err, req, res, next) {
  switch (err.code) {
    case ERRORS.INVALID_TYPE:
    case ERRORS.NOT_NULL_VIOLATION:
    case ERRORS.CHECK_VIOLATION:
      return res.status(400).send(err.message);
    case ERRORS.FOREIGN_KEY_VIOLATION:
    case ERRORS.UNIQUE_VIOLATION:
      return res.status(400).send(err.detail);
    default:
      next(err);
  }
}