import axios from 'axios';

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
}

export class ErrorHandler {
  static handle(error: unknown): ApiError {
    if (axios.isAxiosError(error)) {
      return {
        message: error.response?.data?.message || error.message,
        status: error.response?.status,
        code: error.code
      };
    }
    
    if (error instanceof Error) {
      return {
        message: error.message
      };
    }
    
    return {
      message: 'An unexpected error occurred'
    };
  }

  static showError(error: ApiError): void {
    console.error('Error:', error);
  }
}