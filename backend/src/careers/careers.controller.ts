import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CareersService } from './careers.service';

@ApiTags('Careers')
@Controller('careers')
export class CareersController {
  constructor(private careersService: CareersService) {}

  @Get('categories')
  getCategories() {
    return this.careersService.getCategories();
  }

  @Get(':categoryId/careers')
  getCareersByCategory(@Param('categoryId') categoryId: string) {
    return this.careersService.getCareersByCategory(categoryId);
  }

  @Get(':careerId/specializations')
  getSpecializations(@Param('careerId') careerId: string) {
    return this.careersService.getSpecializations(careerId);
  }

  @Get(':categoryId/questions')
  getQuestions(@Param('categoryId') categoryId: string) {
    return this.careersService.getQuestions(categoryId);
  }

  @Get('content/:categoryId/modules')
  getModules(@Param('categoryId') categoryId: string) {
    return this.careersService.getModules(categoryId);
  }

  @Get('content/:categoryId/modules/:moduleId')
  getModuleContent(
    @Param('categoryId') categoryId: string,
    @Param('moduleId') moduleId: string,
  ) {
    return this.careersService.getModuleContent(categoryId, moduleId);
  }

  @Get('content/:categoryId/modules/:moduleId/questions')
  getModuleQuestions(
    @Param('categoryId') categoryId: string,
    @Param('moduleId') moduleId: string,
  ) {
    return this.careersService.getModuleQuestions(categoryId, moduleId);
  }

  @Get('content/:categoryId/roles')
  getRoles(@Param('categoryId') categoryId: string) {
    return this.careersService.getRoles(categoryId);
  }

  @Get('content/:categoryId/skills')
  getSkills(@Param('categoryId') categoryId: string) {
    return this.careersService.getSkills(categoryId);
  }

  @Get('content/:categoryId/flashcards')
  getFlashcards(@Param('categoryId') categoryId: string) {
    return this.careersService.getFlashcards(categoryId);
  }

  @Get('content/:categoryId/lessons')
  getLessons(@Param('categoryId') categoryId: string) {
    return this.careersService.getLessons(categoryId);
  }

  @Get('content/:categoryId/analysis')
  getAnalysis(@Param('categoryId') categoryId: string) {
    return this.careersService.getAnalysis(categoryId);
  }

  @Get('content/:categoryId/tasks')
  getTasks(@Param('categoryId') categoryId: string) {
    return this.careersService.getTasks(categoryId);
  }
}
