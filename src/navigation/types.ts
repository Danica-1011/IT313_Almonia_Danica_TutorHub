import {
  NavigatorScreenParams,
  CompositeScreenProps,
} from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type AppTabParamList = {
  Sessions: undefined;
  MyBookings: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<AppTabParamList>;
  SessionDetails: { sessionId: number };
  BookSession: { sessionId: number };
};

export type LoginScreenProps = NativeStackScreenProps<
  AuthStackParamList,
  "Login"
>;
export type RegisterScreenProps = NativeStackScreenProps<
  AuthStackParamList,
  "Register"
>;

export type SessionsTabProps = CompositeScreenProps<
  BottomTabScreenProps<AppTabParamList, "Sessions">,
  NativeStackScreenProps<RootStackParamList>
>;

export type MyBookingsTabProps = CompositeScreenProps<
  BottomTabScreenProps<AppTabParamList, "MyBookings">,
  NativeStackScreenProps<RootStackParamList>
>;

export type SessionDetailsProps = NativeStackScreenProps<
  RootStackParamList,
  "SessionDetails"
>;

export type BookSessionProps = NativeStackScreenProps<
  RootStackParamList,
  "BookSession"
>;