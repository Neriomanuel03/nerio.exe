import { useEffect, useState } from "react";

const NAME = "NÉRIO MANUEL";
const toBase64 = (data: ArrayBuffer) =>
  btoa(String.fromCharCode(...new Uint8Array(data)));

export function EncryptedName() {
  const [cipher, setCipher] = useState("");
  const [plain, setPlain] = useState(NAME);
  const [shown, setShown] = useState(-2); // -2: a preparar, -1: encriptado, 0..12: letras reveladas

  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) =>
      new Promise((resolve) => {
        timers.push(setTimeout(resolve, ms));
      });
    async function run() {
      // sem Web Crypto (http fora de localhost) ou com menos movimento: mostra logo o nome
      if (
        !window.crypto?.subtle ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        setShown(NAME.length);
        return;
      }
      const key = await crypto.subtle.generateKey(
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt", "decrypt"],
      );
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const encrypted = await crypto.subtle.encrypt(
        { name: "AES-GCM", iv },
        key,
        new TextEncoder().encode(NAME),
      );
      if (cancelled) return;
      setCipher(toBase64(encrypted));
      setShown(-1);
      await wait(1500);
      const decrypted = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv },
        key,
        encrypted,
      );
      if (cancelled) return;
      setPlain(new TextDecoder().decode(decrypted));
      for (let count = 0; count <= NAME.length && !cancelled; count++) {
        setShown(count);
        await wait(105);
      }
    }
    run().catch(() => setShown(NAME.length));
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  const space = plain.indexOf(" ");
  const letters = (from: number, to: number) =>
    [...plain.slice(from, to)].map((letter, offset) => {
      const index = from + offset;
      if (index < shown) return letter;
      return (
        <span key={index} className="cipher-slot">
          <i>{letter}</i>
          <b>{cipher[(index + Math.max(shown, 0) * 3) % cipher.length]}</b>
        </span>
      );
    });

  return (
    <h1 aria-label="Nério Manuel">
      <span aria-hidden="true">
        {shown === -1 ? (
          <span className="cipher-text">{cipher}</span>
        ) : (
          <span style={{ visibility: shown === -2 ? "hidden" : "visible" }}>
            {shown >= NAME.length ? plain.slice(0, space) : letters(0, space)}
            <br />
            <span className="name-accent">
              {shown >= NAME.length
                ? plain.slice(space + 1)
                : letters(space + 1, plain.length)}
            </span>
            <span className="typing-cursor">_</span>
          </span>
        )}
      </span>
    </h1>
  );
}
