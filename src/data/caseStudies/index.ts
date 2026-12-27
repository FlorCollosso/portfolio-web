import type { CaseStudyData } from '../../types/caseStudy'
import { craftingCaseStudy } from './crafting'
import { fpfixCaseStudy } from './fpfix'
import { losAndesCaseStudy } from './losAndes'
import { magicBloomCaseStudy } from './magicBloom'
import { mrObrasCaseStudy } from './mrObras'
import { ochaCaseStudy } from './ocha'
import { pokedexCaseStudy } from './pokedex'
import { rodanterosCaseStudy } from './rodanteros'
import { sparkCaseStudy } from './spark'
import { standUncCaseStudy } from './standUnc'

// Proyectos con caso de estudio ampliado. Los demás siguen usando el modal simple.
const caseStudies: Record<string, CaseStudyData> = {
  [mrObrasCaseStudy.projectId]: mrObrasCaseStudy,
  [rodanterosCaseStudy.projectId]: rodanterosCaseStudy,
  [sparkCaseStudy.projectId]: sparkCaseStudy,
  [losAndesCaseStudy.projectId]: losAndesCaseStudy,
  // Proyectos secundarios: mini casos compactos
  [magicBloomCaseStudy.projectId]: magicBloomCaseStudy,
  [ochaCaseStudy.projectId]: ochaCaseStudy,
  [fpfixCaseStudy.projectId]: fpfixCaseStudy,
  [craftingCaseStudy.projectId]: craftingCaseStudy,
  [standUncCaseStudy.projectId]: standUncCaseStudy,
  [pokedexCaseStudy.projectId]: pokedexCaseStudy,
}

export const getCaseStudy = (projectId?: string) => (projectId ? caseStudies[projectId] : undefined)
