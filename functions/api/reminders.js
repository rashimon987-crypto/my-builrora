import mod from "../../api/reminders.js";
import { adapt } from "../../api/_adapt.js";
export const onRequest = adapt(mod);
