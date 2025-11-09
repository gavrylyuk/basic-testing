// Uncomment the code below and write your tests
import axios from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('axios');
jest.mock('lodash', () => ({
  throttle: jest.fn((fn) => fn),
}));

jest.mock('axios');
jest.mock('lodash', () => {
  const original = jest.requireActual('lodash');
  return {
    ...original,
    throttle: jest.fn((fn) => fn),
  };
});

describe('throttledGetDataFromApi', () => {
  const mockedAxios = axios as jest.Mocked<typeof axios>;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should create instance with provided base url', async () => {
    const mockAxiosInstance = {
      get: jest.fn().mockResolvedValue({ data: {} }),
    } as unknown as ReturnType<typeof axios.create>;

    mockedAxios.create.mockReturnValue(mockAxiosInstance);

    await throttledGetDataFromApi('/posts');

    expect(axios.create).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
    expect(axios.create).toHaveBeenCalledTimes(1);
  });

  test('should perform request to correct provided url', async () => {
    const relativePath = '/posts/1';
    const mockAxiosInstance = {
      get: jest.fn().mockResolvedValue({ data: {} }),
    } as unknown as ReturnType<typeof axios.create>;

    mockedAxios.create.mockReturnValue(mockAxiosInstance);

    await throttledGetDataFromApi(relativePath);

    expect(mockAxiosInstance.get).toHaveBeenCalledWith(relativePath);
    expect(mockAxiosInstance.get).toHaveBeenCalledTimes(1);
  });

  test('should return response data', async () => {
    const relativePath = '/posts/1';
    const mockData = {
      userId: 1,
      id: 1,
      title: 'Test Post',
      body: 'Test content',
    };

    const mockAxiosInstance = {
      get: jest.fn().mockResolvedValue({ data: mockData }),
    } as unknown as ReturnType<typeof axios.create>;

    mockedAxios.create.mockReturnValue(mockAxiosInstance);

    const result = await throttledGetDataFromApi(relativePath);

    expect(result).toEqual(mockData);
  });
});
