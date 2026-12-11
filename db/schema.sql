DROP TABLE IF EXISTS favorites;
DROP TABLE IF EXISTS recipe_tags;
DROP TABLE IF EXISTS recipe_ingredients;
DROP TABLE IF EXISTS tags;
DROP TABLE IF EXISTS ingredients;
DROP TABLE IF EXISTS recipes;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id serial PRIMARY KEY,
  username text NOT NULL UNIQUE,
  password text NOT NULL
);

CREATE TABLE recipes (
  id serial PRIMARY KEY,
  user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  instructions text NOT NULL,
  servings integer NOT NULL CHECK (servings > 0),
  prep_minutes integer CHECK (prep_minutes >= 0),
  cook_minutes integer CHECK (cook_minutes >= 0),
  is_public boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE ingredients (
  id serial PRIMARY KEY,
  name text NOT NULL UNIQUE
);

CREATE TABLE recipe_ingredients (
  id serial PRIMARY KEY,
  recipe_id integer NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  ingredient_id integer NOT NULL REFERENCES ingredients(id),
  quantity numeric(8, 2) NOT NULL CHECK (quantity > 0),
  unit text NOT NULL CHECK (unit IN ('g', 'kg', 'ml', 'l', 'tsp', 'tbsp', 'cup', 'oz', 'lb', 'each')),
  note text,
  UNIQUE (recipe_id, ingredient_id, unit)
);

CREATE TABLE tags (
  id serial PRIMARY KEY,
  name text NOT NULL UNIQUE
);

CREATE TABLE recipe_tags (
  recipe_id integer NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  tag_id integer NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (recipe_id, tag_id)
);

CREATE TABLE favorites (
  user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  recipe_id integer NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, recipe_id)
);

CREATE INDEX ON recipes (user_id);
CREATE INDEX ON recipe_ingredients (recipe_id);
CREATE INDEX ON recipe_ingredients (ingredient_id);
CREATE INDEX ON recipe_tags (tag_id);
CREATE INDEX ON favorites (recipe_id);