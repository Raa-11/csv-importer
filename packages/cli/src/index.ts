import { Command } from "commander";
import { addCommand } from "./commands/add.js";

const program = new Command();

program
  .name("svelte-data-importer")
  .description("CLI toolkit for generating spreadsheet import workflows in Svelte and SvelteKit")
  .version("0.1.0");

program.addCommand(addCommand);

program.parse();
