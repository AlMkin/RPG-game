function play(players) {
  let survivors = players.filter((player) => !player.isDead());

  while (survivors.length > 1) {
    for (const player of survivors) {
      if (!player.isDead()) {
        player.turn(survivors);
      }
    }

    survivors = survivors.filter((player) => !player.isDead());
  }

  const [winner] = survivors;
  if (winner) {
    console.log(`Победитель: ${winner.name}.`);
  }

  return winner;
}

export default play;
