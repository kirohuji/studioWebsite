import { Controller, Get } from '@nestjs/common';
import { CompanyService } from './company.service';

@Controller('api/v1/company')
export class CompanyController {
  constructor(private readonly companyService: CompanyService) {}

  @Get()
  findOne() {
    return this.companyService.findOne();
  }
}
