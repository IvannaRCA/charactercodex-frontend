import apiInstance from "./apiInstance";

export const getRaces = () => apiInstance.get("/races").then((res) => res.data);
export const getClasses = () => apiInstance.get("/classes").then((res) => res.data);
export const getWeapons = () => apiInstance.get("/weapons").then((res) => res.data);
export const getArmors = () => apiInstance.get("/armors").then((res) => res.data);
export const getObjects = () => apiInstance.get("/objects").then((res) => res.data);
export const getSpells = () => apiInstance.get("/spells").then((res) => res.data);