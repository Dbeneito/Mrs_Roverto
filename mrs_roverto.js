function marsRover(plateauUpperRight, roverInputs) {
    const directions = ['N', 'E', 'S', 'W'];
    const moves = {
      'N': [0, 1],
      'E': [1, 0],
      'S': [0, -1],
      'W': [-1, 0]
    };
  
    const [xMax, yMax] = plateauUpperRight;
    let results = [];
  
    for (let i = 0; i < roverInputs.length; i += 2) {
      let [x, y, orientation] = roverInputs[i].split(' ');
      x = parseInt(x, 10);
      y = parseInt(y, 10);
  
      let instructions = roverInputs[i + 1];
      let dirIdx = directions.indexOf(orientation);
  
      for (let instr of instructions) {
        if (instr === 'L') {
          dirIdx = (dirIdx + 3) % 4;
        } else if (instr === 'R') {
          dirIdx = (dirIdx + 1) % 4;
        } else if (instr === 'M') {
          let [dx, dy] = moves[directions[dirIdx]];
          let newX = x + dx;
          let newY = y + dy;
          if (newX >= 0 && newX <= xMax && newY >= 0 && newY <= yMax) {
            x = newX;
            y = newY;
          }
        }
      }
  
      results.push(`${x} ${y} ${directions[dirIdx]}`);
    }
  
    return results;
  }
  
  /* Ejemplo de uso */
  const plateau = [5, 5];
  const inputs = ['1 2 N', 'LMLMLMLMM', '3 3 E', 'MMRMMRMRRM'];
  
  const output = marsRover(plateau, inputs);
  console.log(output.join(' '));  
  