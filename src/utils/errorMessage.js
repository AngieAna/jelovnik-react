// Pretvara HTTP status kod u poruku za korisnika

// kad server uopšte ne odgovara (npr. Express nije pokrenut)
export const NETWORK_ERROR = 'Server nije dostupan. Pokušaj ponovo kasnije.'

export const getErrorMessage = (status, serverMessage) => {
  if (status === 400) {
    return serverMessage || 'Neispravni podaci'
  }
  if (status === 404) {
    return 'Jelo nije pronađeno'
  }
  if (status === 500) {
    return 'Došlo je do greške na serveru'
  }
  if (status >= 502) {
    return NETWORK_ERROR // 502, 503, 504 – server ne odgovara
  }
  return serverMessage || 'Nešto nije u redu'
}