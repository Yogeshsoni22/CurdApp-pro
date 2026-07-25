export interface Item {
  _id: string;
  name: string;
  description: string;
  createdAt?: string;
  updatedAt?: string;
}

export type HomeStackParamList = {
  Home: undefined;
  Edit: { item: Item };
};

export type TabParamList = {
  HomeTab: undefined;
  AddTab: undefined;
  TestTab: undefined;
  BlogTab: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  Main: undefined;
};
