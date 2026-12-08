// <reference types="cypress" />

import * as commomCommands from './commands/common'
import * as profileCommands from './commands/profile'


Cypress.Commands.addAll(commomCommands)
Cypress.Commands.addAll(profileCommands)


export {}