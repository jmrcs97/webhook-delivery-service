export interface DeliveryLogProps {
  id: string
  webhookId: string
  eventType: string
  payload: unknown
  status: string
  response: string | null
  attempts: number
  createdAt: Date
}

export class DeliveryLog {
  private constructor(private readonly props: DeliveryLogProps) {}

  static create(props: DeliveryLogProps): DeliveryLog {
    return new DeliveryLog(props)
  }

  get id(): string {
    return this.props.id
  }

  get webhookId(): string {
    return this.props.webhookId
  }

  get eventType(): string {
    return this.props.eventType
  }

  get payload(): unknown {
    return this.props.payload
  }

  get status(): string {
    return this.props.status
  }

  get response(): string | null {
    return this.props.response
  }

  get attempts(): number {
    return this.props.attempts
  }

  get createdAt(): Date {
    return this.props.createdAt
  }

  toJSON(): DeliveryLogProps {
    return { ...this.props }
  }
}
