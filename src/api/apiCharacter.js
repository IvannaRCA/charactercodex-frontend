import apiInstance from "./apiInstance";

const BASE = "/characters";

export const getCharacters = () => apiInstance.get(BASE).then((res) => res.data);
export const getCharacterById = (id) => apiInstance.get(`${BASE}/${id}`).then((res) => res.data);
export const createCharacter = (data) => apiInstance.post(BASE, data).then((res) => res.data);
export const updateCharacter = (id, data) => apiInstance.put(`${BASE}/${id}`, data).then((res) => res.data);
export const deleteCharacter = (id) => apiInstance.delete(`${BASE}/${id}`).then((res) => res.data);

export const equipWeapon = (id, weaponId) =>
  apiInstance.put(`${BASE}/${id}/inventory/weapon`, { weaponId }).then((res) => res.data);

export const unequipWeapon = (id) =>
  apiInstance.delete(`${BASE}/${id}/inventory/weapon`).then((res) => res.data);

export const equipArmor = (id, armorId) =>
  apiInstance.put(`${BASE}/${id}/inventory/armor`, { armorId }).then((res) => res.data);

export const unequipArmor = (id) =>
  apiInstance.delete(`${BASE}/${id}/inventory/armor`).then((res) => res.data);

export const addObject = (id, objectId, quantity) =>
  apiInstance.post(`${BASE}/${id}/inventory/objects`, { objectId, quantity }).then((res) => res.data);

export const removeObject = (id, objectId) =>
  apiInstance.delete(`${BASE}/${id}/inventory/objects/${objectId}`).then((res) => res.data);

export const updateGold = (id, gold) =>
  apiInstance.put(`${BASE}/${id}/inventory/gold`, { gold }).then((res) => res.data);

export const addSpell = (id, spellId) =>
  apiInstance.post(`${BASE}/${id}/spells`, { spellId }).then((res) => res.data);

export const removeSpell = (id, spellId) =>
  apiInstance.delete(`${BASE}/${id}/spells/${spellId}`).then((res) => res.data);