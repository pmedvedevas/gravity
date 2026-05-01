import { GravitySimulation } from "./components/GravitySimulation.ts";
import { SettingsUI } from "./components/SettingsUI.ts";

new SettingsUI();
const simulation = new GravitySimulation();
simulation.start();
