import mod from "../../api/webhook.js";
import { adapt } from "../../api/_adapt.js";
export const onRequest = adapt(mod);
