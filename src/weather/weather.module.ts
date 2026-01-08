// weather/weather.module.ts
import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';

import { WeatherService } from './weather.service';
import { CacheService } from '../cache/cache.service'; // Adjust path if needed
import { WeatherController } from './weather.controller';

@Module({
  imports: [HttpModule], 
  controllers: [WeatherController],
  providers: [WeatherService, CacheService],
})
export class WeatherModule {}