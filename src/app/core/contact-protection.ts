import { isDevMode } from '@angular/core';
import { initBotId } from 'botid/client/core';
import { CONTACT_ENDPOINT } from '../sections/contact/contact.config';

let initialized = false;

export function protectContact(): void {
  if (initialized || isDevMode()) return;
  initBotId({
    protect: [{ path: CONTACT_ENDPOINT, method: 'POST', advancedOptions: { checkLevel: 'basic' } }],
  });
  initialized = true;
}
