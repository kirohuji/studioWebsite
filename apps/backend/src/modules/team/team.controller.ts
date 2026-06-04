import { Controller, Get } from '@nestjs/common';
import { TeamService } from './team.service';

@Controller('api/v1/team')
export class TeamController {
  constructor(private readonly teamService: TeamService) {}

  @Get()
  findAll() {
    return this.teamService.findAll();
  }
}
