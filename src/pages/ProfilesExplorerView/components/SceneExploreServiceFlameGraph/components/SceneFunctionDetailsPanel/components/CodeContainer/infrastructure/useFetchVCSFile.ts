import { useQuery } from '@tanstack/react-query';

import { DataSourceProxyClientBuilder } from '../../../../../../../infrastructure/series/http/DataSourceProxyClientBuilder';
import { intellijClient } from '../../GitHubContextProvider/infrastructure/IntellijClient';
import { PrivateVcsClient } from '../../GitHubContextProvider/infrastructure/PrivateVcsClient';

type FetchParams = {
  enabled: boolean;
  functionName: string;
  serviceName: string;
  dataSourceUid: string;
  repository: string;
  gitRef: string;
  localPath: string;
  rootPath: string;
};

type FetchResponse = {
  isFetching: boolean;
  error: Error | null;
  fileInfo?: {
    content: string;
    URL: string;
  };
};

export function useFetchVCSFile({
  enabled,
  dataSourceUid,
  repository,
  gitRef,
  localPath,
  rootPath,
}: FetchParams): FetchResponse {
  const privateVcsClient = DataSourceProxyClientBuilder.build(dataSourceUid, PrivateVcsClient);
  const { isFetching, error, data } = useQuery({
    enabled: Boolean(enabled && localPath),
    queryKey: ['vcs-file', repository, gitRef, localPath, rootPath],
    queryFn: () =>
      privateVcsClient
        .getFile(repository, gitRef, localPath, rootPath)
        .then((code) => ({
          content: code.content,
          URL: code.URL,
        }))
        .then((json) => ({ URL: json.URL, content: atob(json.content) })),
  });

  return {
    isFetching,
    error: privateVcsClient.isAbortError(error) ? null : error,
    fileInfo: data,
  };
}

export function useFetchVCSFileIntellij({
  localPath,
  rootPath,
  functionName,
  serviceName,
}: FetchParams): FetchResponse {
  const client = intellijClient;
  const { isFetching, error, data } = useQuery({
    enabled: true,
    queryKey: ['vcs-file', localPath, rootPath, functionName, serviceName],
    queryFn: () =>
      client.fetchFile(localPath, functionName, serviceName).then((code) => ({
        content: code,
        URL: '',
      })),
  });

  return {
    isFetching,
    error: error,
    fileInfo: data,
  };
}
