const uuidPattern = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
const questionId = /^(?:orig-(?:d1|d2|uel)-\d+(?:-es)?|[up]\d+|[0-3])$/;
const text = value => typeof value === 'string' && value.trim().length > 0 && value.length <= 16_000;
const types = { 'ENEM · 1º dia': 90, 'ENEM · 2º dia': 90, 'Vestibular UTFPR': 40, 'Vestibular UTFPR · 60 questões': 60, 'Vestibular tradicional': 60 };
const editTypes = new Set(['revision', 'postEdit', 'visibility']);
export const isUUID = value => typeof value === 'string' && uuidPattern.test(value);

export function validRecord(row) {
  if (!row || typeof row.id !== 'string') return false;
  const { id, type, data, base, version } = row;
  if (editTypes.has(type)) {
    if (!isUUID(version) || !(base === '' || base === undefined || isUUID(base))) return false;
  } else if (base || !(version === undefined || isUUID(version)) || !isUUID(id)) {
    return false;
  }
  if (type === 'visibility') {
    return typeof data === 'boolean' && /^visibility:(?:(?:questao|cartao|post):[a-z0-9-]{1,80}|simulado:(?:original-(?:d1(?:-es)?|d2|uel)|Vestibular UTFPR(?: · 60 questões)?|ENEM(?: · [12]º dia)?|Vestibular tradicional|[-a-f0-9]{36}))$/.test(id);
  }
  if (type === 'instagram') return typeof data === 'string' && /^\w[\w.]{0,29}$/.test(data);
  if (!Array.isArray(data)) return false;

  switch (type) {
    case 'postEdit':
      if (id !== 'post-inicial' && !(id.startsWith('post-') && isUUID(id.slice(5)))) return false;
      return data.length === 3 && data.every(text);
    case 'post':
      return data.length === 3 && data.every(text);
    case 'evento':
      return [3, 4].includes(data.length) && data.every(text) && /^\d{4}-\d\d-\d\d$/.test(data[0]);
    case 'prova': {
      const [title, kind, questions, date] = data;
      return data.length === 4 && text(title) && Object.hasOwn(types, kind) &&
        Array.isArray(questions) && questions.length === types[kind] &&
        new Set(questions).size === questions.length &&
        questions.every(id => typeof id === 'string' && (questionId.test(id) || isUUID(id))) &&
        typeof date === 'string' && (date === '' || /^\d{4}-\d\d-\d\d$/.test(date));
    }
    case 'revision': {
      const target = id.slice(4);
      if (!id.startsWith('rev-') || !(questionId.test(target) || isUUID(target))) return false;
      break;
    }
    case 'questao':
      break;
    default:
      return false;
  }

  const [, , , choices, key, , , , cards, metadata] = data;
  return [8, 9, 10, 11].includes(data.length) &&
    [0, 1, 2, 5].every(index => text(data[index])) &&
    ((data[6] === '' && data[7] === '') || [6, 7].every(index => text(data[index]))) &&
    Array.isArray(choices) && [4, 5].includes(choices.length) && choices.every(text) &&
    Number.isInteger(key) && key >= -1 && key < choices.length &&
    (data.length < 9 || (Array.isArray(cards) && cards.every(pair => Array.isArray(pair) &&
      pair.length === 2 && pair.every(text)))) &&
    (data.length < 10 || (Array.isArray(metadata) && metadata.length === 3 &&
      metadata.every(value => typeof value === 'string' && value.length <= 200))) &&
    (data.length < 11 || (data[10] && typeof data[10] === 'object' && !Array.isArray(data[10]) &&
      ['ingles', 'espanhol'].every(language => {
        const variant = data[10][language];
        return variant && text(variant.prompt) && Array.isArray(variant.choices) &&
          [4, 5].includes(variant.choices.length) && variant.choices.every(text) &&
          Number.isInteger(variant.key) && variant.key >= -1 && variant.key < variant.choices.length &&
          (variant.explanation === undefined || text(variant.explanation));
      })));
}

const kinds = {
  lista: ['acerto', 'erro'],
  simulado: ['acerto', 'erro'],
  cartao: ['De novo', 'Difícil', 'Bom', 'Fácil'],
  post: ['abertura'],
  problema: ['Gabarito', 'Imagem', 'Enunciado', 'Outro']
};

export function validMetric(event) {
  return event && isUUID(event.id) && Object.hasOwn(kinds, event.kind) &&
    kinds[event.kind].includes(event.result) && typeof event.group === 'string' &&
    event.group.trim() && event.group.length <= 160;
}
