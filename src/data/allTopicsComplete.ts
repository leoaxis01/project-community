// Complete resource collection for all 17 topics
// Importing from individual topic files with comprehensive content

import { frontendResources } from './topics/frontend';
import { backendResources } from './topics/backend';
import { databaseResources } from './topics/database';
import { mobileResources } from './topics/mobile';
import { devopsResources } from './topics/devops';
import { securityResources } from './topics/security';
import { networkingResources } from './topics/networking';
import { fullstackResources } from './topics/fullstack';
import { dsaResources } from './topics/dsa';
import { systemDesignResources } from './topics/systemdesign';
import { testingResources } from './topics/testing';
import { uiuxResources } from './topics/uiux';
import { dataScienceResources } from './topics/datascience';
import { blockchainResources } from './topics/blockchain';
import { gameDevResources } from './topics/gamedev';
import { aimlResources } from './topics/aiml';
import { sdlcResources } from './topics/sdlc';

// Combine all resources
export const allTopicsComplete = [
  ...frontendResources,
  ...backendResources,
  ...databaseResources,
  ...mobileResources,
  ...devopsResources,
  ...securityResources,
  ...networkingResources,
  ...fullstackResources,
  ...dsaResources,
  ...systemDesignResources,
  ...testingResources,
  ...uiuxResources,
  ...dataScienceResources,
  ...blockchainResources,
  ...gameDevResources,
  ...aimlResources,
  ...sdlcResources,
]

export default allTopicsComplete
