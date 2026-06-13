export function validRegister(dateFormular = {}) {
  const erori = {};

  const username = dateFormular.username;
  const parola = dateFormular.parola;
  const confirmareParola = dateFormular.confirmareParola;
  const varsta = dateFormular.varsta;

  if (typeof username !== "string" || username.length < 8) {
    erori.username = "Username-ul trebuie sa contina minim 8 caractere";
  }

  if (typeof parola !== "string") {
    //eroare adaugata pentru a verifica daca parola este un string
    erori.parola = "Parola trebuie sa fie text"; 
  } else if (parola.length < 10) {
    erori.parola = "Parola trebuie sa aiba cel putin 10 caractere";
  } else if (!/[A-Z]/.test(parola)) {
    erori.parola = "Parola trebuie sa contina cel putin o majuscula";
  } else if (!/[0-9]/.test(parola)) {
    erori.parola = "Parola trebuie sa contina cel putin o cifra";
  }

  if (parola !== confirmareParola) {
    erori.confirmareParola = "Parolele nu coincid";
  }

  // Verificarea varstei cu check pentru NaN dupa sugestie AI
  if (typeof varsta !== "number" || Number.isNaN(varsta) || varsta < 16 || varsta > 99) {
    erori.varsta = "Varsta trebuie sa fie intre 16 si 99 ani";
  }

  return {
    valid: Object.keys(erori).length === 0,
    erori
  };
}