/**
 * Cookie utility functions for managing authentication tokens
 */

export const cookies = {
  /**
   * Set a cookie with the given name, value, and expiration days
   */
  set: (name: string, value: string, days: number = 7): void => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    try {
      const date = new Date();
      date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
      const expires = "expires=" + date.toUTCString();
      const secure = window.location.protocol === 'https:' ? '; Secure' : '';
      const sameSite = '; SameSite=Lax';

      // encodeURIComponent to safely store values with spaces/special chars
      document.cookie = `${name}=${encodeURIComponent(value)}; ${expires}; path=/${secure}${sameSite}`;
    } catch (error) {
      // Provide readable error message
      console.error(`[Cookies] Failed to set cookie '${name}':`, error);
    }
  },

  /**
   * Get a cookie by name
   */
  get: (name: string): string | null => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return null;
    }

    try {
      const nameEQ = name + '=';
      const cookiesArr = document.cookie ? document.cookie.split(';') : [];

      for (let cookie of cookiesArr) {
        cookie = cookie.trim();
        if (cookie.indexOf(nameEQ) === 0) {
          return decodeURIComponent(cookie.substring(nameEQ.length));
        }
      }
      return null;
    } catch (error) {
      console.error(`[Cookies] Failed to get cookie '${name}':`, error);
      return null;
    }
  },

  /**
   * Delete a cookie by name
   */
  delete: (name: string): void => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    try {
      // Set expiry in the past to remove cookie
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    } catch (error) {
      console.error(`[Cookies] Failed to delete cookie '${name}':`, error);
    }
  },

  /**
   * Set authentication tokens in cookies
   */
  setAuthTokens: function (accessToken: string, refreshToken: string): void {
    this.set('accessToken', accessToken, 1); // 1 day for access token
    this.set('refreshToken', refreshToken, 7); // 7 days for refresh token
  },

  /**
   * Get access token from cookie
   */
  getAccessToken: function (): string | null {
    return this.get('accessToken');
  },

  /**
   * Get refresh token from cookie
   */
  getRefreshToken: function (): string | null {
    return this.get('refreshToken');
  },

  /**
   * Clear all auth tokens from cookies
   */
  clearAuthTokens: function (): void {
    this.delete('accessToken');
    this.delete('refreshToken');
  },
};