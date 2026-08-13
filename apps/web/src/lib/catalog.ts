export interface Work {
  id: string;
  iswc: string;
  title: string;
  writers: Writer[];
  publishers: Publisher[];
  splits: Split[];
  territories: string[];
  mediaTypes: MediaType[];
  versions: WorkVersion[];
}
