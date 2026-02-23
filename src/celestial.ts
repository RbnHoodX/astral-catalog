export interface CelestialObject {
  id: number;
  name: string;
  type: string;
  observedAt: string;
}

export function createCelestialObject(id: number, name: string, type: string): CelestialObject {
  const obj: CelestialObject = {
    id: id,
    name: name,
    type: type,
    observedAt: new Date().toISOString()
  };
  return obj;
}
