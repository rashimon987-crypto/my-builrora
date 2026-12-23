import mod from "../../api/manifest.js";
import { adapt } from "../../api/_adapt.js";
export const onRequest = adapt(mod);

