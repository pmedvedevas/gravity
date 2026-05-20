import { GravitySimulation } from "./components/GravitySimulation";
import { SettingsUI } from "./components/SettingsUI";

new SettingsUI();
const simulation = new GravitySimulation();
simulation.start();
