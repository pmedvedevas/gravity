import { GravitySimulation } from "./components/GravitySimulation";
import { SettingsUI } from "./components/SettingsUI";
import { SimulationConfig } from "./components/GlobalConfig";

const config = new SimulationConfig();
new SettingsUI(config);
const simulation = new GravitySimulation(config);
simulation.start();
