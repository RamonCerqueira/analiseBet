import { Controller, Get } from '@nestjs/common';
import { AnalysisService } from './analysis.service';

@Controller()
export class AnalysisController {
  constructor(private readonly analysisService: AnalysisService) {}

  @Get('predictions')
  getPredictions() {
    return this.analysisService.getPredictions();
  }

  @Get('valuebets')
  getValueBets() {
    return this.analysisService.getValueBets();
  }
}
