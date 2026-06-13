import { describe, it, expect } from "vitest";
import { validRegister } from "../src/validRegister.js";

describe("validRegister - teste initiale", () => {
  it("accepta formular valid", () => {
    const rezultat = validRegister({
      username: "ioanaden",
      parola: "Testing1299",
      confirmareParola: "Testing1299",
      varsta: 26,
    });

    expect(rezultat.valid).toBe(true);
    expect(rezultat.erori).toEqual({});
  });

  it("respinge username scurt", () => {
    const rezultat = validRegister({
      username: "ioana",
      parola: "Testing1299",
      confirmareParola: "Testing1299",
      varsta: 26,
    });

    expect(rezultat.valid).toBe(false);
    expect(rezultat.erori.username).toBe(
      "Username-ul trebuie sa contina minim 8 caractere",
    );
  });

  it("respinge parola scurta", () => {
    const rezultat = validRegister({
      username: "ioanaden",
      parola: "Test123",
      confirmareParola: "Test123",
      varsta: 26,
    });

    expect(rezultat.valid).toBe(false);
    expect(rezultat.erori.parola).toBe(
      "Parola trebuie sa aiba cel putin 10 caractere",
    );
  });

  it("respinge parola fara majuscula", () => {
    const rezultat = validRegister({
      username: "ioanaden",
      parola: "testing1299",
      confirmareParola: "testing1299",
      varsta: 26,
    });

    expect(rezultat.valid).toBe(false);
    expect(rezultat.erori.parola).toBe(
      "Parola trebuie sa contina cel putin o majuscula",
    );
  });

  it("respinge parola fara cifra", () => {
    const rezultat = validRegister({
      username: "ioanaden",
      parola: "TestingTest",
      confirmareParola: "TestingTest",
      varsta: 26,
    });

    expect(rezultat.valid).toBe(false);
    expect(rezultat.erori.parola).toBe(
      "Parola trebuie sa contina cel putin o cifra",
    );
  });

  it("respinge daca difera parolele", () => {
    const rezultat = validRegister({
      username: "ioanaden",
      parola: "Testing1299",
      confirmareParola: "Testing0000",
      varsta: 26,
    });

    expect(rezultat.valid).toBe(false);
    expect(rezultat.erori.confirmareParola).toBe("Parolele nu coincid");
  });

  it("respinge varsta sub limita minima", () => {
    const rezultat = validRegister({
      username: "ioanaden",
      parola: "Testing1299",
      confirmareParola: "Testing1299",
      varsta: 15,
    });

    expect(rezultat.valid).toBe(false);
    expect(rezultat.erori.varsta).toBe(
      "Varsta trebuie sa fie intre 16 si 99 ani",
    );
  });

  it("respinge varsta peste limita maxima", () => {
    const rezultat = validRegister({
      username: "ioanaden",
      parola: "Testing1299",
      confirmareParola: "Testing1299",
      varsta: 100,
    });

    expect(rezultat.valid).toBe(false);
    expect(rezultat.erori.varsta).toBe(
      "Varsta trebuie sa fie intre 16 si 99 ani",
    );
  });
});

// teste rulate dupa prima verificare cu stryker

describe("validRegister - teste rulate pentru mutanti", () => {
  it("respinge username care nu este text", () => {
    const rezultat = validRegister({
      username: 12345678,
      parola: "Testing1299",
      confirmareParola: "Testing1299",
      varsta: 26,
    });

    expect(rezultat.valid).toBe(false);
    expect(rezultat.erori.username).toBe(
      "Username-ul trebuie sa contina minim 8 caractere",
    );
  });

  it("respinge parola care nu este text", () => {
    const rezultat = validRegister({
      username: "ioanaden",
      parola: 1234567890,
      confirmareParola: 1234567890,
      varsta: 26,
    });

    expect(rezultat.valid).toBe(false);
    expect(rezultat.erori.parola).toBe("Parola trebuie sa fie text");
  });

  it("accepta parola cu exact 10 caractere", () => {
    const rezultat = validRegister({
      username: "ioanaden",
      parola: "Testing129",
      confirmareParola: "Testing129",
      varsta: 26,
    });

    expect(rezultat.valid).toBe(true);
    expect(rezultat.erori.parola).toBeUndefined();
  });

  it("respinge varsta scrisa ca text", () => {
    const rezultat = validRegister({
      username: "ioanaden",
      parola: "Testing1299",
      confirmareParola: "Testing1299",
      varsta: "26",
    });

    expect(rezultat.valid).toBe(false);
    expect(rezultat.erori.varsta).toBe(
      "Varsta trebuie sa fie intre 16 si 99 ani",
    );
  });

  it("accepta varsta minima 16 ani", () => {
    const rezultat = validRegister({
      username: "ioanaden",
      parola: "Testing1299",
      confirmareParola: "Testing1299",
      varsta: 16,
    });

    expect(rezultat.valid).toBe(true);
    expect(rezultat.erori.varsta).toBeUndefined();
  });

  it("accepta varsta maxima 99 ani", () => {
    const rezultat = validRegister({
      username: "ioanaden",
      parola: "Testing1299",
      confirmareParola: "Testing1299",
      varsta: 99,
    });

    expect(rezultat.valid).toBe(true);
    expect(rezultat.erori.varsta).toBeUndefined();
  });
});

// Noi teste sugerate de AI - model ChatGPT 5.5

describe("validRegister - teste suplimentare", () => {
  it("accepta username cu exact 8 caractere", () => {
    const rezultat = validRegister({
      username: "ioanaden",
      parola: "Testing1299",
      confirmareParola: "Testing1299",
      varsta: 26,
    });

    expect(rezultat.valid).toBe(true);
    expect(rezultat.erori.username).toBeUndefined();
  });

  it("respinge username cu 7 caractere", () => {
    const rezultat = validRegister({
      username: "ioanade",
      parola: "Testing1299",
      confirmareParola: "Testing1299",
      varsta: 26,
    });

    expect(rezultat.valid).toBe(false);
    expect(rezultat.erori.username).toBe(
      "Username-ul trebuie sa contina minim 8 caractere",
    );
  });

  it("respinge formularul fara username", () => {
    const rezultat = validRegister({
      parola: "Testing1299",
      confirmareParola: "Testing1299",
      varsta: 26,
    });

    expect(rezultat.valid).toBe(false);
    expect(rezultat.erori.username).toBe(
      "Username-ul trebuie sa contina minim 8 caractere",
    );
  });

  it("respinge formularul fara parola", () => {
    const rezultat = validRegister({
      username: "ioanaden",
      confirmareParola: "Testing1299",
      varsta: 26,
    });

    expect(rezultat.valid).toBe(false);
    expect(rezultat.erori.parola).toBe("Parola trebuie sa fie text");
  });

  it("respinge formularul fara confirmarea parolei", () => {
    const rezultat = validRegister({
      username: "ioanaden",
      parola: "Testing1299",
      varsta: 26,
    });

    expect(rezultat.valid).toBe(false);
    expect(rezultat.erori.confirmareParola).toBe("Parolele nu coincid");
  });

  it("respinge confirmarea parolei daca nu este acelasi tip si aceeasi valoare", () => {
    const rezultat = validRegister({
      username: "ioanaden",
      parola: "Testing1299",
      confirmareParola: 1234567899,
      varsta: 26,
    });

    expect(rezultat.valid).toBe(false);
    expect(rezultat.erori.confirmareParola).toBe("Parolele nu coincid");
  });

  it("respinge formularul fara varsta", () => {
    const rezultat = validRegister({
      username: "ioanaden",
      parola: "Testing1299",
      confirmareParola: "Testing1299",
    });

    expect(rezultat.valid).toBe(false);
    expect(rezultat.erori.varsta).toBe(
      "Varsta trebuie sa fie intre 16 si 99 ani",
    );
  });

  it("respinge varsta NaN", () => {
    const rezultat = validRegister({
      username: "ioanaden",
      parola: "Testing1299",
      confirmareParola: "Testing1299",
      varsta: NaN,
    });

    expect(rezultat.valid).toBe(false);
    expect(rezultat.erori.varsta).toBe(
      "Varsta trebuie sa fie intre 16 si 99 ani",
    );
  });

  it("returneaza mai multe erori daca mai multe campuri sunt invalide", () => {
    const rezultat = validRegister({
      username: "ioana",
      parola: "test",
      confirmareParola: "altceva",
      varsta: 12,
    });

    expect(rezultat.valid).toBe(false);

    expect(rezultat.erori).toEqual({
      username: "Username-ul trebuie sa contina minim 8 caractere",
      parola: "Parola trebuie sa aiba cel putin 10 caractere",
      confirmareParola: "Parolele nu coincid",
      varsta: "Varsta trebuie sa fie intre 16 si 99 ani",
    });
  });

  it("respinge formularul gol", () => {
    const rezultat = validRegister();

    expect(rezultat.valid).toBe(false);

    expect(rezultat.erori.username).toBe(
      "Username-ul trebuie sa contina minim 8 caractere",
    );

    expect(rezultat.erori.parola).toBe("Parola trebuie sa fie text");

    expect(rezultat.erori.varsta).toBe(
      "Varsta trebuie sa fie intre 16 si 99 ani",
    );
  });
});
