export interface WebhookProps {
  id: string
  url: string
  events: string[]
  secret: string
  userId: string
  createdAt: Date
}

export class Webhook {
  private constructor(private readonly props: WebhookProps) {}

  static create(props: WebhookProps): Webhook {
    return new Webhook(props)
  }

  get id(): string {
    return this.props.id
  }

  get url(): string {
    return this.props.url
  }

  get events(): string[] {
    return [...this.props.events]
  }

  get secret(): string {
    return this.props.secret
  }

  get userId(): string {
    return this.props.userId
  }

  get createdAt(): Date {
    return this.props.createdAt
  }

  subscribesTo(eventType: string): boolean {
    return this.props.events.includes(eventType)
  }

  toJSON(): WebhookProps {
    return { ...this.props, events: [...this.props.events] }
  }
}
