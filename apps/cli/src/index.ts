#!/usr/bin/env node
import { Command } from "commander";
import { signCommand } from "./sign";

const program = new Command();

program
  .name("oss-attest")
  .description("OSS Attestation CLI");

program.addCommand(signCommand);

program.parse(process.argv);
