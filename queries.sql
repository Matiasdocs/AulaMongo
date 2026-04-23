-- Criar tabela
CREATE TABLE test (data JSONB);

-- Inserir JSON
INSERT INTO test (data) VALUES (
'{"level1":{"level2":{"level3":{"level4":{"level5":{"level6":{"level7":{"level8":{"level9":{"level10":{"level11":{"level12":{"level13":{"level14":{"level15":"valor_final"}}}}}}}}}}}}}}}'
);

-- Query nível 15
SELECT data #>> '{level1,level2,level3,level4,level5,level6,level7,level8,level9,level10,level11,level12,level13,level14,level15}'
FROM test;