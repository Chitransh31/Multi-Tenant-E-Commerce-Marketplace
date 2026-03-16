import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Injectable()
export class PrismaTenantService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Sets the tenant context for Row-Level Security (RLS).
   * Must be called at the start of each request that requires tenant isolation.
   * The RLS policies on tenant-scoped tables will filter rows based on this setting.
   */
  async setTenantContext(tenantId: string): Promise<void> {
    await this.prisma.$executeRawUnsafe(
      `SET app.current_tenant = '${tenantId}'`,
    );
  }

  /**
   * Resets the tenant context. Call after request completes.
   */
  async resetTenantContext(): Promise<void> {
    await this.prisma.$executeRawUnsafe(`RESET app.current_tenant`);
  }

  /**
   * Executes a callback within a tenant-scoped transaction.
   * Sets the RLS context, runs the callback, then resets.
   */
  async withTenantContext<T>(
    tenantId: string,
    callback: (prisma: PrismaService) => Promise<T>,
  ): Promise<T> {
    return this.prisma.$transaction(async (tx) => {
      await tx.$executeRawUnsafe(`SET LOCAL app.current_tenant = '${tenantId}'`);
      return callback(tx as unknown as PrismaService);
    });
  }
}
