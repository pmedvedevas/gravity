import { GlobalConfig } from "./GlobalConfig";

// TODO: could clean this up
export class SettingsUI {
    private readonly root = document.getElementById('settings') as HTMLDivElement;

    constructor() {
        this.root.innerHTML =
            `
                <label>
                    Particles count:
                    <input type="number" id="count-input" min="1" value=${GlobalConfig.getParticlesCount()}>
                </label>
                <label>
                    Radius:
                    <input type="number" id="radius-input" min="1" value=${GlobalConfig.getParticleRadius() ?? ""}>
                </label> 
                <label>
                    Bounciness:
                    <input
                        type="range"
                        id="restitution-input"
                        min="0"
                        max="1"
                        value=${GlobalConfig.getRestitution() ?? ""}
                        step="0.1"
                        type="number"
                        >
                    <span id="restitution-value"></span>
                </label>
                <label>
                    Gravitational constant:
                    <input type="number" id="g-input" value=${GlobalConfig.getG()}>
                </label> 
                <label>
                    Gravity:
                    <input type="checkbox" onchange="GlobalConfig.toggleGravity()">
                 </label>
              <button type="button" id="play-btn">Play</button>
              <button type="button" id="reset-btn">Reset</button>
            `
        const playBtn = document.getElementById("play-btn");
        playBtn?.addEventListener("click", () => {
            GlobalConfig.toggleIsPlaying();
            playBtn!.textContent = `${GlobalConfig.isPlaying() ? 'Pause' : 'Play'}`
        })
        const countInput = document.querySelector<HTMLInputElement>("#count-input");
        countInput?.addEventListener('input', (e) => {
            const value = Number(countInput?.value)
            if (!isNaN(value)) {
                GlobalConfig.setParticlesCount(value);
            }
        })
        const radiusInput = document.querySelector<HTMLInputElement>("#radius-input");
        radiusInput?.addEventListener('input', (e) => {
            const value = Number(radiusInput?.value)
            GlobalConfig.setParticleRadius(isNaN(value) ? undefined : value);
        })
        const resetBtn = document.getElementById("reset-btn");
        resetBtn?.addEventListener("click", () => {
            GlobalConfig.toggleReset();
        })
        const restitutionValue = document.getElementById("restitution-value");
        restitutionValue!.innerHTML = `${GlobalConfig.getRestitution()}`;
        const restitutionInput = document.querySelector<HTMLInputElement>("#restitution-input");
        restitutionInput?.addEventListener("click", (e) => {
            const value = Number(restitutionInput?.value)
            if (!isNaN(value)) {
                GlobalConfig.setRestitution(value);
                restitutionValue!.innerHTML = `${value}`;
            }
        })
        const gInput = document.querySelector<HTMLInputElement>("#g-input");
        gInput?.addEventListener('input', (e) => {
            const value = Number(gInput?.value)
            if (!isNaN(value)) {
                GlobalConfig.setG(value);
            }
        })
    }
}