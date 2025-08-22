
export interface AdoptMeItem {
  itemName: string;
  category: string;
  valueElvebredd: string;
  valueAMTV: string;
  demand: string;
  stability: string;
  summary: string;
  sources: GroundingChunk[];
}

export interface Web {
  uri: string;
  title: string;
}

export interface GroundingChunk {
  web: Web;
}
