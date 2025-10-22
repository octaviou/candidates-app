import { Controller, Get, Post, UseInterceptors, UploadedFile, BadRequestException, Body } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('candidates')
  getCandidates() {
    return this.appService.getCandidates();
  }

  @Post('candidate')
  @UseInterceptors(FileInterceptor('file'))
  candidateUpload(@UploadedFile() file: Express.Multer.File, @Body() body: { name: string; surname: string }) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    const allowedMimeTypes = [
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    ];
    
    if (!allowedMimeTypes.includes(file.mimetype) && !file.originalname.toLowerCase().endsWith('.xls')) {
      throw new BadRequestException('Only XLS files are allowed');
    }

    const candidate = this.appService.processCandidate(file, body.name, body.surname);
    
    return candidate;
  }
}
