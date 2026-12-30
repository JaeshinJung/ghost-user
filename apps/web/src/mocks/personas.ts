import type { Persona } from "@ghost-user/shared";
import { alex, minsu, priya, sunja } from "@ghost-user/shared/personas";

export const mockPersonas: Persona[] = [sunja, minsu, priya, alex];

export const personaById = (id: string) => mockPersonas.find((p) => p.id === id);
