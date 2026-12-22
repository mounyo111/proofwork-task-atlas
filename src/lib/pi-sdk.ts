export type PiAuthResult = {
  accessToken: string;
  user: { uid: string; username?: string };
};

export type PiSdk = {
  init: (options: { version: string; sandbox: boolean }) => void;
  authenticate: (
    scopes: string[],
    onIncompletePaymentFound: (payment: unknown) => void,
  ) => Promise<PiAuthResult>;
};

declare global {
  interface Window {
    Pi?: PiSdk;
  }
}

let sdkPromise: Promise<PiSdk> | undefined;
let initialized = false;

export async function loadPiSdk(): Promise<PiSdk> {
  if (typeof window === "undefined") {
    throw new Error("Pi sign-in is available in a browser.");
  }

  if (!window.Pi) {
    if (!sdkPromise) {
      sdkPromise = new Promise<PiSdk>((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://sdk.minepi.com/pi-sdk.js";
        script.async = true;
        script.onload = () => {
          if (window.Pi) resolve(window.Pi);
          else reject(new Error("The Pi SDK did not initialise."));
        };
        script.onerror = () => {
          sdkPromise = undefined;
          script.remove();
          reject(new Error("The Pi SDK could not be loaded."));
        };
        document.head.appendChild(script);
      });
    }
    await sdkPromise;
  }

  const pi = window.Pi;
  if (!pi) throw new Error("The Pi SDK is unavailable.");

  if (!initialized) {
    // ProofWork is registered on Pi Testnet. Production must use sandbox: false.
    pi.init({ version: "2.0", sandbox: true });
    initialized = true;
  }

  return pi;
}
