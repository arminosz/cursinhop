// Gabaritos definitivos UTFPR. Índices das alternativas: A=0, B=1, C=2, D=3, E=4; anulada=-1.
// Questões de língua estrangeira têm gabaritos separados por idioma porque a numeração é compartilhada.
export const utfprAnswerKeys = {
  "inverno-2023": {
    title: "UTFPR · Vestibular de Inverno 2023",
    date: "2023-06-04",
    durationMinutes: 300,
    questionCount: 60,
    answers: {
      1:1,2:0,3:3,4:3,5:4,6:3,7:3,8:2,9:3,10:0,11:3,12:4,
      19:3,20:2,21:3,22:1,23:3,24:2,25:2,26:0,27:2,28:3,29:2,30:2,
      31:3,32:4,33:0,34:1,35:2,36:3,37:4,38:3,39:4,40:2,41:2,42:4,
      43:0,44:4,45:1,46:2,47:4,48:3,49:2,50:3,51:4,52:1,53:2,54:0,
      55:2,56:1,57:3,58:-1,59:2,60:4
    },
    languages: {
      13:{ingles:1,espanhol:4},14:{ingles:2,espanhol:3},15:{ingles:0,espanhol:4},
      16:{ingles:0,espanhol:3},17:{ingles:3,espanhol:0},18:{ingles:3,espanhol:2}
    }
  },
  "verao-2024": {
    title: "UTFPR · Vestibular de Verão 2024",
    date: "2023-11-19",
    durationMinutes: 300,
    questionCount: 60,
    answers: {
      1:3,2:4,3:3,4:0,5:1,6:1,7:4,8:4,9:2,10:3,11:0,12:2,
      19:1,20:2,21:4,22:0,23:1,24:4,25:2,26:2,27:4,28:4,29:1,30:2,
      31:3,32:0,33:0,34:4,35:3,36:3,37:2,38:1,39:4,40:3,41:0,42:3,
      43:3,44:0,45:2,46:4,47:0,48:1,49:1,50:1,51:1,52:-1,53:1,54:2,
      55:3,56:0,57:4,58:1,59:-1,60:3
    },
    languages: {
      13:{ingles:0,espanhol:3},14:{ingles:2,espanhol:3},15:{ingles:1,espanhol:1},
      16:{ingles:4,espanhol:1},17:{ingles:2,espanhol:4},18:{ingles:4,espanhol:3}
    }
  },
  "inverno-2024": {
    title: "UTFPR · Vestibular de Inverno 2024",
    date: "2024-05-19",
    durationMinutes: 300,
    questionCount: 60,
    answers: {
      1:1,2:2,3:0,4:4,5:1,6:3,7:4,8:0,9:2,10:0,11:3,12:4,
      19:4,20:0,21:2,22:-1,23:2,24:0,25:2,26:3,27:1,28:2,29:4,30:4,
      31:2,32:3,33:2,34:1,35:2,36:3,37:2,38:3,39:4,40:1,41:0,42:1,
      43:4,44:3,45:4,46:1,47:2,48:0,49:3,50:1,51:2,52:2,53:1,54:4,
      55:4,56:0,57:-1,58:1,59:1,60:4
    },
    languages: {
      13:{ingles:1,espanhol:3},14:{ingles:0,espanhol:4},15:{ingles:2,espanhol:1},
      16:{ingles:0,espanhol:1},17:{ingles:3,espanhol:3},18:{ingles:1,espanhol:0}
    }
  },
  "verao-2025": {
    title: "UTFPR · Vestibular de Verão 2025",
    date: "2024-11-17",
    durationMinutes: 300,
    questionCount: 60,
    answers: {
      1:4,2:0,3:4,4:2,5:3,6:0,7:1,8:3,9:0,10:2,11:2,12:2,
      19:0,20:1,21:3,22:2,23:1,24:2,25:2,26:2,27:4,28:4,29:3,30:1,
      31:1,32:3,33:0,34:2,35:0,36:2,37:1,38:1,39:4,40:1,41:4,42:3,
      43:0,44:0,45:1,46:0,47:1,48:3,49:2,50:2,51:-1,52:3,53:2,54:1,
      55:3,56:0,57:2,58:0,59:3,60:3
    },
    languages: {
      13:{ingles:3,espanhol:3},14:{ingles:1,espanhol:3},15:{ingles:2,espanhol:0},
      16:{ingles:2,espanhol:3},17:{ingles:1,espanhol:0},18:{ingles:0,espanhol:4}
    }
  },
  "verao-2027": {
    title: "UTFPR · Vestibular de Verão 2027",
    date: "2026-11-22",
    durationMinutes: 240,
    questionCount: 40,
    answers: {
      1:2,2:1,3:1,4:2,5:4,6:0,7:3,8:1,
      13:3,14:1,15:-1,16:3,17:3,18:0,19:1,20:2,
      21:4,22:1,23:0,24:4,25:1,26:3,27:1,28:-1,29:3,30:4,
      31:0,32:3,33:2,34:2,35:2,36:1,37:3,38:1,39:4,40:0
    },
    languages: {
      9:{ingles:1,espanhol:2},10:{ingles:3,espanhol:2},
      11:{ingles:4,espanhol:3},12:{ingles:2,espanhol:4}
    }
  }
};

export function utfprAnswerFor(edition, questionNumber, language) {
  const exam = utfprAnswerKeys[edition];
  if (!exam) return undefined;
  const languagePair = exam.languages?.[questionNumber];
  if (languagePair) return language ? languagePair[language] : undefined;
  return exam.answers[questionNumber];
}
