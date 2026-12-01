-- 1. Cria a base de dados (caso ainda não exista)
CREATE DATABASE IF NOT EXISTS dc;
USE dc;

CREATE TABLE obras (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    codinome VARCHAR(255) NOT NULL,
    tipo VARCHAR(100),
    status VARCHAR(100),
    imagem VARCHAR(255)
);