import {
    Controller,
    Get,
    Param,
    HttpException,
    HttpStatus,
  } from '@nestjs/common';
  import { WeatherService } from './weather.service';
  
  @Controller('weather')
  export class WeatherController {
    constructor(private readonly weatherService: WeatherService) {}
  
    @Get(':city')
    async getWeather(@Param('city') city: string) {
      if (!city || typeof city !== 'string') {
        throw new HttpException('Invalid city', HttpStatus.BAD_REQUEST);
      }
      return this.weatherService.getWeather(city);
    }
  }