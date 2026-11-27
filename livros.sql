

CREATE TABLE livros (
  id INTEGER PRIMARY KEY,
  titulo TEXT NOT NULL,
  autor TEXT NOT NULL,
  genero TEXT NOT NULL,
  preco REAL NOT NULL CHECK (preco >= 0)
);

CREATE TABLE estoque (
  livro_id INTEGER PRIMARY KEY,
  quantidade INTEGER NOT NULL DEFAULT 0 CHECK (quantidade >= 0),
  FOREIGN KEY (livro_id) REFERENCES livros(id)
);

INSERT INTO livros (id, titulo, autor, genero, preco) VALUES
  (1, 'O Pequeno Príncipe', 'Antoine de Saint-Exupéry', 'Fábula', 39.90),
  (2, 'Dom Casmurro', 'Machado de Assis', 'Romance', 34.50),
  (3, 'Orgulho e Preconceito', 'Jane Austen', 'Romance', 42.90),
  (4, 'A Revolução dos Bichos', 'George Orwell', 'Ficção', 29.90),
  (5, 'O Hobbit', 'J. R. R. Tolkien', 'Fantasia', 49.90),
  (6, 'Memórias Póstumas', 'Machado de Assis', 'Clássico', 36.00),
  (7, 'Dom Quixote', 'Miguel de Cervantes', 'Aventura', 54.90),
  (8, 'Frankenstein', 'Mary Shelley', 'Terror', 37.90);



