import type { CaseStudyData } from '../../types/caseStudy'
import { craftingCaseStudy } from './crafting'
import { fpfixCaseStudy } from './fpfix'
import { gotasDeOasisCaseStudy } from './gotasDeOasis'
import { losAndesCaseStudy } from './losAndes'
import { magicBloomCaseStudy } from './magicBloom'
import { mrObrasCaseStudy } from './mrObras'
import { ochaCaseStudy } from './ocha'
import { pokedexCaseStudy } from './pokedex'
import { raisseCaseStudy } from './raisse'
import { rodanterosCaseStudy } from './rodanteros'
import { sistemaTicketsCaseStudy } from './sistemaTickets'
import { sparkCaseStudy } from './spark'
import { standUncCaseStudy } from './standUnc'

// Proyectos con caso de estudio ampliado. Los demás siguen usando el modal simple.
const caseStudies: Record<string, CaseStudyData> = {
  [mrObrasCaseStudy.projectId]: mrObrasCaseStudy,
  [sistemaTicketsCaseStudy.projectId]: sistemaTicketsCaseStudy,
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
  [gotasDeOasisCaseStudy.projectId]: gotasDeOasisCaseStudy,
  [raisseCaseStudy.projectId]: raisseCaseStudy,
}

export const getCaseStudy = (projectId?: string) => (projectId ? caseStudies[projectId] : undefined)
