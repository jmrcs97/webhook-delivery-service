export interface QueueProvider {
  addWebhookJob(data: { webhookId: string; url: string; secret: string; type: string; data: any }): Promise<void>
}
