import type { ICard } from "../Cards/Cards";

export interface Body {
  id: number;
  content: string;
}

export interface FetchParams {
  method: 'GET' | 'POST' | 'DELETE';
  body?: string;
  headers?: HeadersInit | undefined;
}

export interface RequestParams {
  url: string;
  baseUrl: string;
  params: FetchParams;
  onError: (error: string) => void;
  onStatus: (status: number) => void;
  onData: (data: ICard[]) => void;
}

export async function makeRequest({ baseUrl, url, params, onError, onStatus, onData }: RequestParams) {
  // console.log('makeRequest params', params);
  // console.log('makeRequest url', url);

  try {
    const response = await fetch(baseUrl + url, params);
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    // console.log(response);
    if (response.status === 204) {
      // onStatus({status: response.status});
      onStatus(response.status);
      return;
    }
    const data: ICard[] = await response.json();
    onData(data);

  } catch (err) {
    const result = err instanceof Error ? err.message : 'Unknown error';
    onError(result);
  }
}
