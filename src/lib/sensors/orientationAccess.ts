/**
 * Getting at the orientation sensor across browsers.
 *
 * - iOS Safari 13+: DeviceOrientationEvent.requestPermission() must be called
 *   from inside a tap/click handler, and the page must be served over HTTPS.
 * - Android Chrome/Firefox: no prompt, but HTTPS is still required.
 * - Desktop browsers usually have the API but never deliver real readings,
 *   so we probe for an actual event before claiming tilt works.
 */

export type TiltAvailability = "available" | "denied" | "unsupported" | "insecure";

type PermissionFn = () => Promise<string>;

let cached: TiltAvailability | null = null;

export function getCachedAvailability(): TiltAvailability | null {
  return cached;
}

/** True when the browser has the API at all (before permission/probing). */
export function hasOrientationApi(): boolean {
  return typeof window !== "undefined" && "DeviceOrientationEvent" in window;
}

function needsPermissionPrompt(): boolean {
  if (!hasOrientationApi()) return false;
  const DOE = window.DeviceOrientationEvent as unknown as { requestPermission?: PermissionFn };
  return typeof DOE.requestPermission === "function";
}

/** Waits for one deviceorientation event with real numbers in it. */
function probe(timeoutMs = 1200): Promise<boolean> {
  return new Promise((resolve) => {
    let done = false;
    const finish = (ok: boolean) => {
      if (done) return;
      done = true;
      window.removeEventListener("deviceorientation", onEvent);
      clearTimeout(timer);
      resolve(ok);
    };
    const onEvent = (e: DeviceOrientationEvent) => {
      if (typeof e.beta === "number" && typeof e.gamma === "number") finish(true);
    };
    const timer = setTimeout(() => finish(false), timeoutMs);
    window.addEventListener("deviceorientation", onEvent);
  });
}

/**
 * Ask for sensor access. CALL THIS SYNCHRONOUSLY FROM A CLICK HANDLER —
 * iOS rejects the permission request if anything async happens first.
 */
export function requestTiltAccess(): Promise<TiltAvailability> {
  if (typeof window === "undefined") return Promise.resolve("unsupported");
  if (cached === "available") return Promise.resolve(cached);
  if (!hasOrientationApi()) return Promise.resolve((cached = "unsupported"));
  if (!window.isSecureContext) return Promise.resolve((cached = "insecure"));

  let permission: Promise<"granted" | "denied" | "prompt">;
  if (needsPermissionPrompt()) {
    try {
      permission = (window.DeviceOrientationEvent as unknown as { requestPermission: PermissionFn })
        .requestPermission()
        .then((r) => (r === "granted" ? "granted" : r === "denied" ? "denied" : "prompt"))
        .catch(() => "denied" as const);
    } catch {
      permission = Promise.resolve("denied");
    }
  } else {
    permission = Promise.resolve("granted");
  }

  return permission.then(async (p) => {
    // Trust real readings over the permission answer: some browsers report
    // "prompt" yet deliver events, others say "granted" with no sensor at all.
    const ok = await probe();
    if (ok) return (cached = "available");
    cached = p === "granted" ? "unsupported" : "denied";
    return cached;
  });
}

export const availabilityCopy: Record<Exclude<TiltAvailability, "available">, { title: string; body: string; short: string }> = {
  denied: {
    title: "Tilt is switched off",
    short: "Tap controls are on. Allow Motion & Orientation access to use tilt.",
    body: "Motion access was blocked, so tap controls are on. iPhone: fully close this tab, reopen it and tap Allow when asked (also check Settings → Apps → Safari → Motion & Orientation Access). Android: tap the icon by the address bar → Permissions → Motion sensors → Allow.",
  },
  unsupported: {
    title: "No tilt sensor here",
    short: "This device isn't sending motion data, so tap controls are on.",
    body: "This device or browser isn't sending motion data (common on laptops and some in-app browsers). Tap controls are on instead.",
  },
  insecure: {
    title: "Tilt needs HTTPS",
    short: "Open the https:// link to use tilt. Tap controls are on for now.",
    body: "Phones only share motion sensors with secure (https://) pages. Open the deployed https link — tap controls are on for now.",
  },
};
