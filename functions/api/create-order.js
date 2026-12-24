import mod from "../../api/create-order.js";
import { adapt } from "../../api/_adapt.js";
export const onRequest = adapt(mod);
