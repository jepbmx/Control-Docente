type ResetTokenData = {
  correo: string;
  rol: "alumno" | "maestro";
  expiresAt: number;
};

const tokenStore = new Map<string, ResetTokenData>();

export function saveResetToken(
  token: string,
  data: ResetTokenData
) {
  tokenStore.set(token, data);
}

export function getResetToken(token: string) {
  return tokenStore.get(token);
}

export function deleteResetToken(token: string) {
  tokenStore.delete(token);
}

export function cleanupExpiredTokens() {
  const now = Date.now();

  for (const [token, data] of tokenStore.entries()) {
    if (data.expiresAt < now) {
      tokenStore.delete(token);
    }
  }
}
