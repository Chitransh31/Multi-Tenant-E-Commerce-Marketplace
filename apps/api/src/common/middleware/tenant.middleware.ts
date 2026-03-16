import { Injectable, NestMiddleware, BadRequestException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { PrismaService } from '../../database/prisma.service';
import { PrismaTenantService } from '../../database/prisma-tenant.service';

@Injectable()
export class TenantMiddleware implements NestMiddleware {
  constructor(
    private readonly prisma: PrismaService,
    private readonly prismaTenant: PrismaTenantService,
  ) {}

  async use(req: Request & { tenantId?: string }, res: Response, next: NextFunction) {
    const tenantId = this.resolveTenantId(req);

    if (!tenantId) {
      return next();
    }

    // Validate tenant exists and is active
    const tenant = await this.prisma.tenant.findUnique({
      where: { id: tenantId },
    });

    if (!tenant) {
      throw new BadRequestException('Invalid tenant');
    }

    if (tenant.status !== 'ACTIVE') {
      throw new BadRequestException('Tenant is not active');
    }

    // Set tenant context on request and for RLS
    req.tenantId = tenant.id;
    await this.prismaTenant.setTenantContext(tenant.id);

    // Reset tenant context after response
    res.on('finish', async () => {
      await this.prismaTenant.resetTenantContext();
    });

    next();
  }

  private resolveTenantId(req: Request): string | null {
    // Priority 1: X-Tenant-ID header (for API clients)
    const headerTenantId = req.headers['x-tenant-id'] as string;
    if (headerTenantId) {
      return headerTenantId;
    }

    // Priority 2: Subdomain (e.g., vendor-slug.marketplace.com)
    const host = req.hostname;
    if (host) {
      const parts = host.split('.');
      if (parts.length >= 3) {
        // Could look up tenant by slug here for subdomain-based resolution
        // For now, we rely on X-Tenant-ID header
      }
    }

    return null;
  }
}
