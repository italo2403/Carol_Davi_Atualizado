CREATE DATABASE IF NOT EXISTS escola;
USE escola;
-- drop table users;
-- CREATE TABLE users (
  -- id INT AUTO_INCREMENT PRIMARY KEY,
  -- nome VARCHAR(100),
  -- email VARCHAR(100) UNIQUE,
  -- senha VARCHAR(100)
-- );
drop table usuarios;

CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  senha VARCHAR(255) NOT NULL,
  role ENUM('aluno','professor','gestor','admin') NOT NULL DEFAULT 'aluno'
);

INSERT INTO usuarios (nome, email, senha, role)
VALUES 
("João da Silva", "aluno@escola.com", "12345", "aluno"),
("Maria Souza", "prof@escola.com", "12345", "professor"),
("Carlos Lima", "gestor@escola.com", "12345", "gestor"),
("Admin Master", "admin@escola.com", "12345", "admin");


INSERT INTO usuarios (nome, email, senha, role)
VALUES ("Lucas Silva", "lucas@escola.com", "12345", "aluno");


INSERT INTO usuarios (nome, email, senha, role)
VALUES ("Italo Nunes", "italo@escola.com", "12345", "aluno");