CREATE DATABASE IF NOT EXISTS lista_usuarios
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE lista_usuarios;

CREATE TABLE IF NOT EXISTS usuarios (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  senha VARCHAR(255) NOT NULL,
  papel ENUM('adm', 'usuário') NOT NULL DEFAULT 'usuário'
);

INSERT INTO usuarios (id, nome, email, senha, papel) VALUES
  (1, 'Ana Silva', 'ana.silva@example.com', 'Ana#2026!Pass', 'adm'),
  (2, 'Bruno Costa', 'bruno.costa@example.com', 'B1uN0_c0st4', 'usuário'),
  (3, 'Carla Souza', 'carla.souza@example.com', 'C@rl4_S0uz4', 'usuário'),
  (4, 'Diego Lima', 'diego.lima@example.com', 'D!3g0_L1m4', 'usuário'),
  (5, 'Elena Rocha', 'elena.rocha@example.com', 'E13n4_R0ch4', 'adm'),
  (6, 'Fernando Alves', 'fernando.alves@example.com', 'F3rn@nd0_2026', 'usuário'),
  (7, 'Gabriela Mendes', 'gabriela.mendes@example.com', 'G@b!_M3nd3s', 'usuário'),
  (8, 'Henrique Santos', 'henrique.santos@example.com', 'H3nr!qu3_S', 'usuário'),
  (9, 'Isabela Ferreira', 'isabela.ferreira@example.com', '!s@b3l4_F3rr', 'usuário'),
  (10, 'João Pereira', 'joao.pereira@example.com', 'J0@o_P3r3!r4', 'usuário')
ON DUPLICATE KEY UPDATE
  nome = VALUES(nome), email = VALUES(email), senha = VALUES(senha), papel = VALUES(papel);
