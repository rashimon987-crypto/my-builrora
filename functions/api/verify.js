import mod from "../../api/verify.js";
import { adapt } from "../../api/_adapt.js";
export const onRequest = adapt(mod);
