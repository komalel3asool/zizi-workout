import { Program } from '../types'
import programData from '../data/program.json'

// Zizi's program lives in src/data/program.json (also used to generate the DB script).
// Fully editable in the Program tab once loaded.
export function buildDefaultProgram(): Program {
  return JSON.parse(JSON.stringify(programData)) as Program
}
