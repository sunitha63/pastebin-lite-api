import { Body, Controller, Get, Param, Post, Req, Res } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { Response } from 'express';

@Controller('api/paste')
export class ApiGatewayController {
  constructor(private readonly configService: ConfigService) {}

  private get pasteServiceUrl(): string {
    return this.configService.get<string>('PASTE_SERVICE_BASE_URL');
  }

  private get gatewayBaseUrl(): string {
    return this.configService.get<string>('API_GATEWAY_BASE_URL');
  }

  // Create paste
  @Post()
  async createPaste(@Body() body: any) {
    const { data } = await axios.post(
      `${this.pasteServiceUrl}/internal/pastes`,
      body,
    );

    return {
      id: data._id,
      url: `${this.gatewayBaseUrl}/p/${data._id}`,
    };
  }

  // Fetch paste (API)
  @Get(':id')
  async fetchPaste(
    @Param('id') id: string,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    try {
      const { data } = await axios.get(
        `${this.pasteServiceUrl}/internal/pastes/${id}`,
        {
          headers: {
            'x-test-now-ms': req.headers['x-test-now-ms'],
          },
        },
      );

      res.json({
        content: data.content,
        remaining_views:
          data.maxViews !== null
            ? Math.max(data.maxViews - data.viewsUsed, 0)
            : null,
        expires_at: data.expiresAt ?? null,
      });
    } catch {
      res.status(404).json({ error: 'Paste not found' });
    }
  }
}
