import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import {
  FormField,
  FormRoot,
  disabled,
  email,
  form,
  maxLength,
  required,
  validate,
} from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import {
  CONTACT_EMAIL,
  CONTACT_ENDPOINT,
  CONTACT_TIMEOUT_MS,
} from '../sections/contact/contact.config';

const topics = ['game', 'purchase', 'bug', 'privacy', 'other'] as const;
const copy = {
  cs: {
    topic: 'Téma',
    topics: {
      game: 'Pomoc s hraním',
      purchase: 'Nákup a odemčení hry',
      bug: 'Technický problém',
      privacy: 'Ochrana soukromí',
      other: 'Jiný dotaz',
    },
    email: 'E-mail pro odpověď',
    message: 'Zpráva',
    hint: 'Neuvádějte údaje o dětech, hesla ani platební údaje.',
    invalidEmail: 'Zadejte platnou e-mailovou adresu.',
    emptyMessage: 'Napište, s čím potřebujete pomoct.',
    submit: 'Odeslat zprávu',
    sending: 'Odesílání…',
    fallback: 'Napsat e-mailem',
    privacy: 'Jak podpora zpracovává údaje',
    retention:
      'Podpora použije zprávu a e-mailovou adresu k vyřízení dotazu. Běžnou korespondenci správce smaže do 6 měsíců od vyřešení dotazu.',
    local:
      'V místním náhledu není připojená pošta. Tlačítko „Napsat e-mailem“ otevře vaši poštovní aplikaci s připravenou zprávou. Tam ji můžete odeslat.',
    blocked:
      'Ochrana proti spamu nemohla ověřit požadavek. Zkuste to znovu nebo napište přímo e-mailem.',
    error: 'Zprávu se nepodařilo odeslat. Zkuste to znovu nebo napište e-mailem.',
    limit: 'Příliš mnoho pokusů. Zkuste to za 10 minut nebo napište e-mailem.',
    sent: 'Zpráva byla odeslána. Odpověď dostanete e-mailem.',
    again: 'Napsat další zprávu',
  },
  en: {
    topic: 'Topic',
    topics: {
      game: 'Gameplay help',
      purchase: 'Purchases and unlocking the game',
      bug: 'Technical issue',
      privacy: 'Privacy',
      other: 'Other question',
    },
    email: 'Your email address',
    message: 'Message',
    hint: 'Leave out personal details about children, passwords and payment information.',
    invalidEmail: 'Enter a valid email address.',
    emptyMessage: 'Describe what you need help with.',
    submit: 'Send message',
    sending: 'Sending…',
    fallback: 'Send by email',
    privacy: 'How support handles your data',
    retention:
      'Nebunny support uses your email address and message to answer your question. The controller deletes routine correspondence within 6 months of resolving your request.',
    local:
      'This local preview has no mail service. Choose “Send by email” to open the prepared message in your email app and send it there.',
    blocked: 'The spam check couldn’t verify your request. Try again or send an email directly.',
    error: 'Your message couldn’t be sent. Try again or send it by email.',
    limit: 'Too many attempts. Try again in 10 minutes or send an email.',
    sent: 'Message received. You’ll get a reply by email.',
    again: 'Write another message',
  },
};

const empty = { topic: topics[0] as (typeof topics)[number], email: '', message: '', hpField: '' };

@Component({
  selector: 'app-nebunny-support',
  imports: [FormRoot, FormField, MatButton, MatFormFieldModule, MatInput, MatSelectModule],
  templateUrl: './support.html',
  styleUrl: './support.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NebunnySupport {
  readonly lang = input.required<'cs' | 'en'>();
  protected readonly t = computed(() => copy[this.lang()]);
  protected readonly topics = topics;
  protected readonly status = signal<
    'idle' | 'sending' | 'sent' | 'error' | 'limit' | 'local' | 'blocked'
  >('idle');
  protected readonly problem = computed(() => {
    const state = this.status();
    return state === 'idle' || state === 'sending' || state === 'sent' ? '' : this.t()[state];
  });
  private readonly model = signal({ ...empty });
  protected readonly support = form(
    this.model,
    (p) => {
      disabled(p.topic, () => this.status() === 'sending');
      required(p.email);
      maxLength(p.email, 200);
      email(p.email);
      required(p.message);
      maxLength(p.message, 5000);
      validate(p.message, ({ value }) => (value().trim() ? undefined : { kind: 'required' }));
    },
    {
      name: 'support',
      submission: {
        action: () => this.send(),
        onInvalid: () => {
          const field = this.support.email().invalid() ? this.support.email : this.support.message;
          field().focusBoundControl();
        },
      },
    },
  );
  protected readonly mailto = computed(() => {
    const { topic, message } = this.model();
    const body = [this.t().topics[topic], '', message.trim()].join('\r\n');
    return `mailto:${CONTACT_EMAIL}?subject=Nebunny%20support&body=${encodeURIComponent(body)}`;
  });

  protected reset(): void {
    this.model.set({ ...empty });
    this.support().reset();
    this.status.set('idle');
  }

  private async send(): Promise<undefined> {
    const { topic, email, message, hpField } = this.model();
    this.status.set('sending');
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'nebunny-support',
          topic: this.t().topics[topic],
          email: email.trim(),
          message: message.trim(),
          language: this.lang(),
          hp_field: hpField,
        }),
        signal: AbortSignal.timeout(CONTACT_TIMEOUT_MS),
      });
      if (
        response.status === 404 &&
        ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)
      ) {
        this.status.set('local');
      } else if (response.status === 403 || response.status === 503) {
        this.status.set('blocked');
      } else if (response.status === 429) {
        this.status.set('limit');
      } else {
        this.status.set(response.ok && (await response.json()).success === true ? 'sent' : 'error');
      }
    } catch {
      this.status.set('error');
    }
    return undefined;
  }
}
