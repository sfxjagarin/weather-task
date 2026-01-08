import { Injectable } from '@nestjs/common';

type CacheEntry = {
    data : any;
    timestamp : number;
};

@Injectable()
export class CacheService {
    private cache = new Map<string, CacheEntry>();
    private readonly ttl = 10 * 60 * 1000; // 10 minutes in milliseconds; 

    get(city: string): any | null {
        const entry = this.cache.get(city);
        if (!entry) return null;

        if (Date.now() - entry.timestamp > this.ttl) {
            this.cache.delete(city);
            return null;
        }

        return entry.data;
    }

    set(city: string, data: any): void {
        this.cache.set(city, { data, timestamp: Date.now() });
    }

}
