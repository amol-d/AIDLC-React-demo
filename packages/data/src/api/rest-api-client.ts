import axios, { type AxiosInstance } from 'axios';
import { RemoteError } from '@aidlc/shared';
import type { TokenStorage } from '../storage/token-storage';
import {
  applyAuthInterceptor,
  applyHeaderInterceptor,
  applyLogInterceptor,
} from './interceptor/interceptors';

/**
 * Thin axios wrapper that normalises transport failures into
 * {@link RemoteError} (mirrors the Flutter repo's `RestApiClient`).
 */
export class RestApiClient {
  private readonly http: AxiosInstance;

  constructor(baseURL: string, tokens: TokenStorage) {
    this.http = axios.create({ baseURL });
    applyHeaderInterceptor(this.http);
    applyAuthInterceptor(this.http, tokens);
    applyLogInterceptor(this.http);
  }

  async get<T>(path: string): Promise<T> {
    try {
      const response = await this.http.get<T>(path);
      return response.data;
    } catch (error) {
      throw RestApiClient.toRemoteError(error);
    }
  }

  async post<T>(path: string, body: unknown): Promise<T> {
    try {
      const response = await this.http.post<T>(path, body);
      return response.data;
    } catch (error) {
      throw RestApiClient.toRemoteError(error);
    }
  }

  private static toRemoteError(error: unknown): RemoteError {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      const message =
        (error.response?.data as { message?: string } | undefined)?.message ??
        error.message;
      return new RemoteError(message, status, error);
    }
    return new RemoteError('Network request failed', undefined, error);
  }
}
