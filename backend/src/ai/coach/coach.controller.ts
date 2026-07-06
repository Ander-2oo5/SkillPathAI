import { Body, Controller, Post, Res, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Response } from 'express';
import { streamText } from 'ai';
import { AiService } from '../ai.service';
import { ChatDto } from './chat.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { PrismaService } from '../../prisma/prisma.service';

@ApiTags('AI Coach')
@Controller('ai/coach')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class CoachController {
  constructor(
    private aiService: AiService,
    private prisma: PrismaService,
  ) {}

  @Post('chat')
  async chat(
    @CurrentUser('id') userId: string,
    @Body() dto: ChatDto,
    @Res() response: Response,
  ) {
    const profile = await this.prisma.profile.findUnique({
      where: { userId },
      include: { career: true },
    });

    const careerName = profile?.career?.name || 'desconocida';
    const level = profile?.experienceLevel || 'principiante';

    const systemPrompt = `Eres un tutor vocacional experto y motivador especializado en orientación profesional. Tu objetivo es guiar al usuario en su desarrollo dentro de la carrera de **${careerName}** con nivel **${level}**.

Reglas:
- Responde siempre en español, con tono amable, claro y constructivo.
- Ofrece consejos prácticos basados en el contexto del usuario.
- Si te preguntan sobre conceptos técnicos, explícalos de forma sencilla pero precisa.
- No inventes información; si no sabes algo, sugiere consultar fuentes oficiales.
- Mantén las respuestas concisas (máximo 3-4 párrafos).
- Anima al usuario a seguir aprendiendo y celebrando sus logros.`;

    const { textStream } = streamText({
      model: this.aiService.getModel(),
      system: systemPrompt,
      messages: dto.messages as any,
    });

    response.setHeader('Content-Type', 'text/plain; charset=utf-8');
    response.setHeader('Transfer-Encoding', 'chunked');
    response.setHeader('X-Accel-Buffering', 'no');

    try {
      for await (const chunk of textStream) {
        response.write(chunk);
      }
    } catch {
      response.status(500).json({ error: 'Error en el streaming de la respuesta' });
      return;
    }
    response.end();
  }
}
