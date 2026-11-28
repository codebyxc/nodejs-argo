// @ts-check
import { appRoot } from "@prisma/composer";
import nodejsService from "./service.mjs";

export default appRoot("sfsf", ({ provision }) => {
  provision(nodejsService);
});
