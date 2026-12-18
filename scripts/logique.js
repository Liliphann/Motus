function checkWord(guess, secret) {
  const result = new Array(secret.length).fill("bad");
  const remaining = secret.split(""); // lettres du mot secret pas encore "utilisées"

  // Passe 1 : les lettres bien placées
  for (let i = 0; i < secret.length; i++) {
    if (guess[i] === secret[i]) {
      result[i] = "good";
      remaining[i] = null; // cette lettre du secret est consommée
    }
  }

  // Passe 2 : les lettres présentes mais mal placées
  for (let i = 0; i < secret.length; i++) {
    if (result[i] === "good") continue; // déjà traitée
    const index = remaining.indexOf(guess[i]);
    if (index !== -1) {
      result[i] = "half";
      remaining[index] = null; // consommée aussi
    }
  }

  return result;
}

function victory(guess, secret) {
  if (guess === secret) {
    return true;
  }
  return false;
}
