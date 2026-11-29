const ACCOUNTS_KEY = "herois-demo-accounts";
const SESSION_KEY = "herois-demo-session";
const HEROES_KEY = "herois-demo-records";

function readJson(key, fallback) {
  const storedValue = localStorage.getItem(key);
  if (storedValue === null) return fallback;

  try {
    return JSON.parse(storedValue);
  } catch {
    throw new Error("Os dados salvos neste navegador estão inválidos. Limpe os dados do site e tente novamente.");
  }
}

function readAccounts() {
  const accounts = readJson(ACCOUNTS_KEY, []);
  if (!Array.isArray(accounts)) {
    throw new Error("A lista de contas locais está inválida. Limpe os dados do site e tente novamente.");
  }
  return accounts;
}

export function createDemoAccount(nome, email) {
  const accounts = readAccounts();
  const normalizedEmail = email.trim().toLowerCase();

  if (accounts.some((account) => account.email === normalizedEmail)) {
    return false;
  }

  accounts.push({ nome: nome.trim(), email: normalizedEmail });
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  return true;
}

export function findDemoAccount(email) {
  const normalizedEmail = email.trim().toLowerCase();
  return readAccounts().find((account) => account.email === normalizedEmail) || null;
}

export function readDemoState() {
  const session = readJson(SESSION_KEY, null);
  const heroes = readJson(HEROES_KEY, []);

  if (session !== null && (typeof session.nome !== "string" || typeof session.email !== "string")) {
    throw new Error("A sessão local está inválida. Saia e entre novamente.");
  }
  if (!Array.isArray(heroes)) {
    throw new Error("A lista de heróis local está inválida. Limpe os dados do site e tente novamente.");
  }

  return { user: session, heroes };
}

export function saveDemoSession(account) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(account));
}

export function clearDemoSession() {
  localStorage.removeItem(SESSION_KEY);
}

export function persistDemoHeroes(heroes) {
  localStorage.setItem(HEROES_KEY, JSON.stringify(heroes));
}
