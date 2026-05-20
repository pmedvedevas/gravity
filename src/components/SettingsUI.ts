import type { SimulationConfig } from "./GlobalConfig";

export class SettingsUI {
    private readonly root = document.getElementById("settings") as HTMLDivElement;

    constructor(private readonly config: SimulationConfig) {
        this.build();
    }

    private build(): void {
        this.root.appendChild(this.createLabel("Particles count:", this.createCountInput()));
        this.root.appendChild(this.createLabel("Radius:", this.createRadiusInput()));
        this.root.appendChild(this.createBouncinessRow());
        this.root.appendChild(this.createLabel("Gravitational constant:", this.createGInput()));
        this.root.appendChild(this.createLabel("Gravity:", this.createGravityCheckbox()));
        this.root.appendChild(this.createPlayButton());
        this.root.appendChild(this.createResetButton());
    }

    private createLabel(text: string, input: HTMLElement): HTMLLabelElement {
        const label = document.createElement("label");
        label.textContent = text;
        label.appendChild(input);
        return label;
    }

    private createCountInput(): HTMLInputElement {
        const input = document.createElement("input");
        input.type = "number";
        input.min = "1";
        input.value = String(this.config.particlesCount);
        input.addEventListener("input", () => {
            const value = Number(input.value);
            if (!Number.isNaN(value) && value > 0) {
                this.config.particlesCount = value;
            }
        });
        return input;
    }

    private createRadiusInput(): HTMLInputElement {
        const input = document.createElement("input");
        input.type = "number";
        input.min = "1";
        if (this.config.particleRadius !== undefined) {
            input.value = String(this.config.particleRadius);
        }
        input.addEventListener("input", () => {
            const value = Number(input.value);
            this.config.particleRadius =
                input.value === "" || Number.isNaN(value) ? undefined : value;
        });
        return input;
    }

    private createBouncinessRow(): HTMLLabelElement {
        const label = document.createElement("label");
        label.textContent = "Bounciness:";

        const input = document.createElement("input");
        input.type = "range";
        input.min = "0";
        input.max = "1";
        input.step = "0.1";
        input.value = String(this.config.restitution);

        const valueDisplay = document.createElement("span");
        valueDisplay.textContent = String(this.config.restitution);

        input.addEventListener("input", () => {
            const value = Number(input.value);
            if (!Number.isNaN(value)) {
                this.config.restitution = value;
                valueDisplay.textContent = String(value);
            }
        });

        label.appendChild(input);
        label.appendChild(valueDisplay);
        return label;
    }

    private createGInput(): HTMLInputElement {
        const input = document.createElement("input");
        input.type = "number";
        input.value = String(this.config.g);
        input.addEventListener("input", () => {
            const value = Number(input.value);
            if (!Number.isNaN(value)) {
                this.config.g = value;
            }
        });
        return input;
    }

    private createGravityCheckbox(): HTMLInputElement {
        const input = document.createElement("input");
        input.type = "checkbox";
        input.checked = this.config.gravityOn;
        input.addEventListener("change", () => {
            this.config.gravityOn = input.checked;
        });
        return input;
    }

    private createPlayButton(): HTMLButtonElement {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = "Play";
        btn.addEventListener("click", () => {
            this.config.playing = !this.config.playing;
            btn.textContent = this.config.playing ? "Pause" : "Play";
        });
        return btn;
    }

    private createResetButton(): HTMLButtonElement {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = "Reset";
        btn.addEventListener("click", () => {
            this.config.reset = true;
        });
        return btn;
    }
}
