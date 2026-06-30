import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getRoot() {
    return {
      message: 'SkillPathAI API is running',
      docs: 'https://skillpathai-qm8r.onrender.com/api/docs',
      version: '1.0',
    };
  }
}
