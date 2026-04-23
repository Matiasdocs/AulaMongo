// Inserir
db.test.insertOne({
    level1: {
      level2: {
        level3: {
          level4: {
            level5: {
              level6: {
                level7: {
                  level8: {
                    level9: {
                      level10: {
                        level11: {
                          level12: {
                            level13: {
                              level14: {
                                level15: "valor_final"
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  })
  
  // Query nível 15
  db.test.find({}, {
    "level1.level2.level3.level4.level5.level6.level7.level8.level9.level10.level11.level12.level13.level14.level15": 1
  })