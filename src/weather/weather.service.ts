import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AxiosError } from 'axios';
import { CacheService } from '../cache/cache.service';
import { HttpService } from '@nestjs/axios';

@Injectable()
export class WeatherService {
  private readonly apiKey: string;
  private readonly baseUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
    private readonly cacheService: CacheService,
  ) {
    this.apiKey = this.configService.get<string>('WEATHER_API_KEY') || '';
    this.baseUrl = this.configService.get<string>('WEATHER_BASE_URL') || '';
  }

  async getWeather(city: string) {
    // 1. Check cache
    const cached = this.cacheService.get(city);
    if (cached) {
      return { ...cached, source: 'cache' };
    }

    try {
      // 2. Fetch from OpenWeatherMap
      const response = await this.httpService
        .get(`${this.baseUrl}/weather`, {
          params: {
            q: city,
            appid: this.apiKey,
            units: 'metric', // for Celsius
          },
        })
        .toPromise();

      if (!response || !response.data) {
        throw new HttpException('Invalid response from weather service', HttpStatus.SERVICE_UNAVAILABLE);
      }
      const { name, main, weather } = response.data;

      if (!name) {
        throw new HttpException('City not found', HttpStatus.NOT_FOUND);
      }

      const weatherData = {
        city: name,
        temperature: main.temp,
        condition: weather[0]?.main || 'Unknown',
        source: 'api',
        cachedAt: new Date().toISOString(),
      };

      // 3. Cache it
      this.cacheService.set(city, weatherData);

      return weatherData;
    } catch (error) {
      if (error instanceof AxiosError) {
        if (error.response?.status === 404) {
          throw new HttpException('City not found', HttpStatus.NOT_FOUND);
        }
        // API down or other error
        throw new HttpException(
          'Weather service unavailable',
          HttpStatus.SERVICE_UNAVAILABLE,
        );
      }
      throw error;
    }
  }
}